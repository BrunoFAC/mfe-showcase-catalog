import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useRetrieveProduct } from "./useRetrieveProduct";

const mocks = vi.hoisted(() => ({ useFetchQuery: vi.fn() }));

vi.mock("shared/fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/fetch")>()),
	useFetchQuery: mocks.useFetchQuery,
}));

describe("useRetrieveProduct", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.useFetchQuery.mockReturnValue({});
	});

	it.each([
		[{ productId: 8 }, true],
		[{ productId: 0 }, false],
		[{ productId: undefined }, false],
		[undefined, false],
	] as const)("enables the query only when the product id exists (%o)", (data, enabled) => {
		renderHook(() => useRetrieveProduct(data));
		const queryOptions = mocks.useFetchQuery.mock.calls[0]?.[0];
		expect(queryOptions.options.enabled).toBe(enabled);
		expect(queryOptions.data).toEqual(enabled ? data : undefined);
	});

	it("calls RetrieveProduct and propagates errors to the global toast handler", () => {
		renderHook(() => useRetrieveProduct({ productId: 8 }));
		const queryOptions = mocks.useFetchQuery.mock.calls[0]?.[0];
		expect(queryOptions).toMatchObject({
			key: "retrieveProduct",
			method: "POST",
			namespace: "acmeApi",
			path: "/api/rpc/RetrieveProduct",
		});
		expect(queryOptions.onError()).toBe(true);
	});
});
