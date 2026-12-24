import { isProductStatus, type ProductDto, type RetrieveProductsInputDto } from "@apiClient";
import type { ProductListFilters } from "@store";
import { toCategoryName } from "@utils";
import { DEFAULT_PAGE_SIZE, EMPTY_VALUE_PLACEHOLDER } from "shared/constants";
import type { CategoryDto, Pagination } from "shared/types";
import { formatCurrency, formatNumber } from "shared/utils";
import type { ProductFiltersForm, ProductRow } from "./productList.types";

const NO_PAGES = 0;

/** Maps a product from the service into a table row, already formatted for display. */
export const toProductRow = (product: ProductDto, categories: CategoryDto[]): ProductRow => ({
	categoryName: toCategoryName(product.categoryId, categories),
	id: product.id,
	name: product.name ?? EMPTY_VALUE_PLACEHOLDER,
	price: formatCurrency(product.price),
	status: product.status,
	stock: formatNumber(product.stock),
});

/** RetrieveProducts input: only the filters that are set, plus the page. */
export const toRetrieveProductsInput = (
	{ categoryId, search, status }: ProductListFilters,
	pageNumber: number,
): RetrieveProductsInputDto => {
	const trimmedSearch = search.trim();
	return {
		pagination: { pageNumber, pageSize: DEFAULT_PAGE_SIZE },
		...(trimmedSearch ? { search: trimmedSearch } : {}),
		...(categoryId ? { categoryId } : {}),
		...(status ? { status } : {}),
	};
};

/** Number of pages for the pagination control. */
export const toTotalPages = ({ pageSize, totalItems }: Pagination) =>
	pageSize > NO_PAGES ? Math.ceil(totalItems / pageSize) : NO_PAGES;

/** Stored filters → filter form values. */
export const toFiltersForm = (filters: ProductListFilters): ProductFiltersForm => ({ ...filters });

/** Filter form values → stored filters (trimmed search, known statuses only). */
export const toProductListFilters = ({
	categoryId,
	search,
	status,
}: ProductFiltersForm): ProductListFilters => ({
	categoryId: categoryId || null,
	search: search.trim(),
	status: isProductStatus(status) ? status : null,
});
