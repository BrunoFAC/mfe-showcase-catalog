import { renderHook } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useRetrieveProducts } from "./useRetrieveProducts";

const mocks = vi.hoisted(() => ({ useFetchQuery: vi.fn() }));

vi.mock("shared/fetch", async (importOriginal) => ({
	...(await importOriginal<typeof import("shared/fetch")>()),
	useFetchQuery: mocks.useFetchQuery,
}));

const INPUT = { pagination: { pageNumber: 2, pageSize: 10 }, search: "lamp" };

describe("useRetrieveProducts", () => {
	beforeEach(() => {
		vi.clearAllMocks();
		mocks.useFetchQuery.mockReturnValue({});
	});

	it("calls RetrieveProducts with the filters and pagination as the query input", () => {
		renderHook(() => useRetrieveProducts(INPUT));
		expect(mocks.useFetchQuery.mock.calls[0]?.[0]).toMatchObject({
			data: INPUT,
			key: "retrieveProducts",
			method: "POST",
			namespace: "acmeApi",
			path: "/api/rpc/RetrieveProducts",
		});
	});

	it("propagates errors to the global toast handler", () => {
		renderHook(() => useRetrieveProducts(INPUT));
		expect(mocks.useFetchQuery.mock.calls[0]?.[0].onError()).toBe(true);
	});
});
