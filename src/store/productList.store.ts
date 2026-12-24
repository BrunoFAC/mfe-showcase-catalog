import type { ProductStatus } from "@apiClient";
import { StoreHelper } from "shared/helpers";
import { useSessionStore } from "shared/stores";

export type ProductListFilters = {
	categoryId: string | null;
	search: string;
	status: ProductStatus | null;
};

export type ProductListState = { filters: ProductListFilters; pageNumber: number };

type ProductListStore = ProductListState & {
	reset: () => void;
	/** New filters always start from the first page. */
	setFilters: (filters: ProductListFilters) => void;
	setPageNumber: (pageNumber: number) => void;
};

const IDENTIFIER = "product-list-store";
const FIRST_PAGE = 1;

export const EMPTY_PRODUCT_FILTERS: ProductListFilters = {
	categoryId: null,
	search: "",
	status: null,
};

export const initialProductListState: ProductListState = {
	filters: EMPTY_PRODUCT_FILTERS,
	pageNumber: FIRST_PAGE,
};

/** List filters and page survive navigation to the detail and back (C1). */
export const useProductListStore = StoreHelper.createStore<ProductListStore>(
	(set) => ({
		...initialProductListState,
		reset: () => set(() => initialProductListState, false, `${IDENTIFIER}/reset`),
		setFilters: (filters) =>
			set(
				(state) => {
					state.filters = filters;
					state.pageNumber = FIRST_PAGE;
				},
				false,
				`${IDENTIFIER}/setFilters`,
			),
		setPageNumber: (pageNumber) =>
			set(
				(state) => {
					state.pageNumber = pageNumber;
				},
				false,
				`${IDENTIFIER}/setPageNumber`,
			),
	}),
	{ name: "Catalog | Product list" },
);

// Role switch or logout resets the remote's stores (§16).
useSessionStore.subscribe((state, previous) => {
	if (state.activeRole !== previous.activeRole) useProductListStore.getState().reset();
});
