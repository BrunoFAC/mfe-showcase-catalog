import { act, renderHook } from "@testing-library/react";
import { createHookTestQueryClient, QueryClientTestProvider } from "@tests";
import type { PropsWithChildren } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useCreateProduct } from "./useCreateProduct";
import { useDeleteProduct } from "./useDeleteProduct";
import { useUpdateProduct } from "./useUpdateProduct";

const mocks = vi.hoisted(() => ({
	mutateAsync: vi.fn(),
	// Same object on every call, like the real useToast.
	toast: { hide: vi.fn(), show: vi.fn() },
	useFetchMutation: vi.fn(),
}));

vi.mock("shared/fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/fetch")>()),
	useFetchMutation: mocks.useFetchMutation,
}));

vi.mock("shared/hooks", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/hooks")>()),
	useToast: () => mocks.toast,
}));

const PRODUCT = {
	categoryId: "books",
	id: 21,
	name: "Refactoring",
	price: 45,
	status: "active",
	stock: 5,
	updatedAt: "",
} as const;
const RESPONSE = { data: PRODUCT, metadata: { correlationId: "c-1" } };
const INPUT = {
	categoryId: "books",
	name: "Refactoring",
	price: 45,
	status: "active",
	stock: 5,
} as const;

type MutationHook = () => { mutateAsync: unknown };

const MUTATION_HOOKS: [string, MutationHook, string, string][] = [
	["useCreateProduct", useCreateProduct, "createProduct", "/api/rpc/CreateProduct"],
	["useUpdateProduct", useUpdateProduct, "updateProduct", "/api/rpc/UpdateProduct"],
	["useDeleteProduct", useDeleteProduct, "deleteProduct", "/api/rpc/DeleteProduct"],
];

const renderWithClient = <T,>(hook: () => T) => {
	const client = createHookTestQueryClient();
	const invalidate = vi.spyOn(client, "invalidateQueries");
	const wrapper = ({ children }: PropsWithChildren) => (
		<QueryClientTestProvider client={client}>{children}</QueryClientTestProvider>
	);
	return { client, invalidate, ...renderHook(hook, { wrapper }) };
};

describe("catalog mutation hooks", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.mutateAsync.mockResolvedValue(RESPONSE);
		mocks.useFetchMutation.mockImplementation(() => ({ mutateAsync: mocks.mutateAsync }));
	});

	it.each(MUTATION_HOOKS)(
		"%s calls %s with the global loader and propagates errors",
		(_, hook, key, path) => {
			renderWithClient(hook);
			const options = mocks.useFetchMutation.mock.calls[0]?.[0];
			expect(options).toMatchObject({
				key,
				method: "POST",
				namespace: "acmeApi",
				path,
				showLoading: true,
			});
			expect(options.onError()).toBe(true);
		},
	);

	it.each(MUTATION_HOOKS)("%s keeps mutateAsync stable across rerenders", (_, hook) => {
		const { rerender, result } = renderWithClient(hook);
		const first = result.current.mutateAsync;
		rerender();
		expect(result.current.mutateAsync).toBe(first);
	});

	it("create caches the new product, invalidates the list and confirms", async () => {
		const { client, invalidate, result } = renderWithClient(useCreateProduct);
		await act(() => result.current.mutateAsync(INPUT));

		expect(client.getQueryData(["retrieveProduct", { productId: 21 }])).toEqual(RESPONSE);
		expect(invalidate).toHaveBeenCalledWith({ queryKey: ["retrieveProducts"] });
		expect(mocks.toast.show).toHaveBeenCalledWith({
			feedbackStatus: "success",
			title: "Produto criado",
		});
	});

	it("update refreshes the detail from the response and invalidates the list", async () => {
		const { client, invalidate, result } = renderWithClient(useUpdateProduct);
		await act(() => result.current.mutateAsync({ ...INPUT, productId: 21 }));

		expect(client.getQueryData(["retrieveProduct", { productId: 21 }])).toEqual(RESPONSE);
		expect(invalidate).toHaveBeenCalledWith({ queryKey: ["retrieveProducts"] });
		expect(mocks.toast.show).toHaveBeenCalledWith({
			feedbackStatus: "success",
			title: "Produto guardado",
		});
	});

	it("delete drops the cached detail and invalidates the list", async () => {
		const { client, invalidate, result } = renderWithClient(useDeleteProduct);
		client.setQueryData(["retrieveProduct", { productId: 21 }], RESPONSE);
		await act(() => result.current.mutateAsync({ productId: 21 }));

		expect(client.getQueryData(["retrieveProduct", { productId: 21 }])).toBeUndefined();
		expect(invalidate).toHaveBeenCalledWith({ queryKey: ["retrieveProducts"] });
		expect(mocks.toast.show).toHaveBeenCalledWith({
			feedbackStatus: "success",
			title: "Produto eliminado",
		});
	});

	it("does not confirm when the request fails", async () => {
		mocks.mutateAsync.mockRejectedValue(new Error("400"));
		const { result } = renderWithClient(useCreateProduct);
		await expect(result.current.mutateAsync(INPUT)).rejects.toThrow("400");
		expect(mocks.toast.show).not.toHaveBeenCalled();
	});
});
