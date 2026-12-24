import { PRODUCT_ID_PARAM } from "@constants";
import { useRetrieveProducts } from "@hooks";
import { EMPTY_PRODUCT_FILTERS, useProductListStore } from "@store";
import { Paths, toCategoryOptions } from "@utils";
import type { FormEvent } from "react";
import { useHasRole, useRetrieveApplicationData } from "shared/hooks";
import { useNavigation } from "shared/navigation";
import { ROLES } from "shared/stores";
import { EMPTY_FILTERS_FORM, useProductFiltersModel } from "./models/productFilters.model";
import {
	toFiltersForm,
	toProductListFilters,
	toProductRow,
	toRetrieveProductsInput,
	toTotalPages,
} from "./productList.mapper";

const NO_PAGES = 0;

/** Product list (C1): stored filters and page, the paginated query, rows and handlers. */
export const useProductListHelper = () => {
	const filters = useProductListStore((store) => store.filters);
	const pageNumber = useProductListStore((store) => store.pageNumber);
	const setFilters = useProductListStore((store) => store.setFilters);
	const setPageNumber = useProductListStore((store) => store.setPageNumber);
	const filtersModel = useProductFiltersModel(toFiltersForm(filters));
	const productsQuery = useRetrieveProducts(toRetrieveProductsInput(filters, pageNumber));
	const appDataQuery = useRetrieveApplicationData();
	const canCreate = useHasRole(ROLES.operator);
	const { navigate } = useNavigation();

	const categories = appDataQuery.data?.data?.categories ?? [];
	const output = productsQuery.data?.data;
	const rows = output ? output.items.map((product) => toProductRow(product, categories)) : [];

	const submitFilters = filtersModel.handleSubmit((values) =>
		setFilters(toProductListFilters(values)),
	);

	return {
		canCreate,
		categoryOptions: toCategoryOptions(categories),
		filtersModel,
		onClearFilters: () => {
			filtersModel.reset(EMPTY_FILTERS_FORM);
			setFilters(EMPTY_PRODUCT_FILTERS);
		},
		onCreate: () => void navigate(Paths.productCreate),
		onOpenProduct: (productId: number) =>
			void navigate(`${Paths.productDetail}?${PRODUCT_ID_PARAM}=${productId}`),
		onPageChange: setPageNumber,
		onSubmitFilters: (event: FormEvent<HTMLFormElement>) => void submitFilters(event),
		pageNumber,
		productsQuery,
		rows,
		totalPages: output ? toTotalPages(output.pagination) : NO_PAGES,
	};
};
