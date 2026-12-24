import { initialSessionState, ROLES, useSessionStore } from "shared/stores";
import { beforeEach, describe, expect, it } from "vitest";
import { initialProductListState, useProductListStore } from "./productList.store";

const FILTERS = { categoryId: "books", search: "code", status: "active" } as const;

describe("useProductListStore", () => {
	beforeEach(() => {
		useProductListStore.setState(initialProductListState);
		useSessionStore.setState({ ...initialSessionState, activeRole: ROLES.operator });
	});

	it("goes back to the first page when the filters change", () => {
		useProductListStore.getState().setPageNumber(3);
		useProductListStore.getState().setFilters(FILTERS);
		expect(useProductListStore.getState()).toMatchObject({ filters: FILTERS, pageNumber: 1 });
	});

	it("resets filters and page", () => {
		useProductListStore.getState().setFilters(FILTERS);
		useProductListStore.getState().reset();
		expect(useProductListStore.getState()).toMatchObject(initialProductListState);
	});

	it("resets when the active role changes", () => {
		useProductListStore.getState().setFilters(FILTERS);
		useSessionStore.getState().clearActiveRole();
		expect(useProductListStore.getState().filters).toEqual(initialProductListState.filters);
	});
});
