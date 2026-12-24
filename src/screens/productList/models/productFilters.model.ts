import { useForm } from "react-hook-form";
import type { ProductFiltersForm } from "../productList.types";

export const EMPTY_FILTERS_FORM: ProductFiltersForm = {
	categoryId: null,
	search: "",
	status: null,
};

/** Product list filters form (no validation: every field is optional). */
export const useProductFiltersModel = (defaultValues: ProductFiltersForm = EMPTY_FILTERS_FORM) =>
	useForm<ProductFiltersForm>({ defaultValues });
