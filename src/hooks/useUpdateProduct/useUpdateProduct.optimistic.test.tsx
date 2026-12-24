import { act, renderHook, waitFor } from "@testing-library/react";
import { createHookTestQueryClient, QueryClientTestProvider } from "@tests";
import type { PropsWithChildren } from "react";
import { FetchError } from "shared/fetch";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useUpdateProduct } from "./useUpdateProduct";

type Settle = { reject?: (error: unknown) => void; resolve?: (value: unknown) => void };

const mocks = vi.hoisted(() => {
	const settle: Settle = {};
	return {
		settle,
		// Same object on every call, like the real useToast.
		toast: { hide: vi.fn(), show: vi.fn() },
		useFetchMutation: vi.fn(),
	};
});

vi.mock("shared/fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/fetch")>()),
	useFetchMutation: mocks.useFetchMutation,
}));

vi.mock("shared/hooks", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/hooks")>()),
	useToast: () => mocks.toast,
}));

const SAVED = {
	categoryId: "books",
	id: 21,
	name: "Refactoring",
	price: 45,
	status: "active",
	stock: 5,
	updatedAt: "",
} as const;
const OTHER = { ...SAVED, id: 22, name: "Clean Code" };
const DETAIL_KEY = ["retrieveProduct", { productId: 21 }];
const LIST_KEY = ["retrieveProducts", { pagination: { pageNumber: 1, pageSize: 10 } }];
const DETAIL = { data: SAVED, metadata: { correlationId: "c-0" } };
const LIST = {
	data: { items: [SAVED, OTHER], pagination: { pageNumber: 1, pageSize: 10, totalItems: 2 } },
	metadata: { correlationId: "c-0" },
};
const INPUT = {
	categoryId: "books",
	name: "Refactoring (2nd edition)",
	price: 50,
	productId: 21,
	status: "active",
	stock: 4,
} as const;
const PREDICTED = { ...SAVED, name: INPUT.name, price: INPUT.price, stock: INPUT.stock };
const RESPONSE = {
	data: { ...PREDICTED, updatedAt: "2026-12-23T10:00:00.000Z" },
	metadata: { correlationId: "c-1" },
};

const renderWithCache = () => {
	const client = createHookTestQueryClient();
	client.setQueryData(DETAIL_KEY, DETAIL);
	client.setQueryData(LIST_KEY, LIST);
	const wrapper = ({ children }: PropsWithChildren) => (
		<QueryClientTestProvider client={client}>{children}</QueryClientTestProvider>
	);
	return { client, ...renderHook(useUpdateProduct, { wrapper }) };
};

describe("useUpdateProduct optimistic update", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.settle.resolve = undefined;
		mocks.settle.reject = undefined;
		// The request stays pending until the test settles it.
		mocks.useFetchMutation.mockImplementation(() => ({
			mutateAsync: () =>
				new Promise((resolve, reject) => {
					mocks.settle.resolve = resolve;
					mocks.settle.reject = reject;
				}),
		}));
	});

	it("shows the predicted product in the detail and list caches while the request is pending", async () => {
		const { client, result } = renderWithCache();
		let pending: Promise<unknown> = Promise.resolve();
		act(() => {
			pending = result.current.mutateAsync(INPUT);
		});

		await waitFor(() => expect(client.getQueryData(DETAIL_KEY)).toMatchObject({ data: PREDICTED }));
		expect(client.getQueryData(LIST_KEY)).toMatchObject({ data: { items: [PREDICTED, OTHER] } });
		expect(mocks.toast.show).not.toHaveBeenCalled();

		await waitFor(() => expect(mocks.settle.resolve).toBeDefined());
		await act(async () => {
			mocks.settle.resolve?.(RESPONSE);
			await pending;
		});
		expect(client.getQueryData(DETAIL_KEY)).toEqual(RESPONSE);
		expect(mocks.toast.show).toHaveBeenCalledTimes(1);
	});

	it.each([403, 500])("rolls both caches back when the request fails with %i", async (status) => {
		const { client, result } = renderWithCache();
		const error = new FetchError(status, {});
		let pending: Promise<unknown> = Promise.resolve();
		act(() => {
			pending = result.current.mutateAsync(INPUT);
		});

		await waitFor(() => expect(client.getQueryData(DETAIL_KEY)).toMatchObject({ data: PREDICTED }));
		await waitFor(() => expect(mocks.settle.reject).toBeDefined());
		await act(async () => {
			mocks.settle.reject?.(error);
			await expect(pending).rejects.toBe(error);
		});

		expect(client.getQueryData(DETAIL_KEY)).toEqual(DETAIL);
		expect(client.getQueryData(LIST_KEY)).toEqual(LIST);
		expect(mocks.toast.show).not.toHaveBeenCalled();
	});
});
