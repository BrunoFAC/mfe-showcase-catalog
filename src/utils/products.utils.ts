import { EMPTY_VALUE_PLACEHOLDER } from "shared/constants";
import type { CategoryDto } from "shared/types";
import { toPositiveInteger } from "shared/utils";

export type SelectOption = { label: string; value: string };

/** Localized category name (from RetrieveApplicationData), or the placeholder when unknown. */
export const toCategoryName = (categoryId: string, categories: CategoryDto[]) =>
	categories.find(({ id }) => id === categoryId)?.name ?? EMPTY_VALUE_PLACEHOLDER;

/** Categories as select options. */
export const toCategoryOptions = (categories: CategoryDto[]): SelectOption[] =>
	categories.map(({ id, name }) => ({ label: name, value: id }));

/** Product id from a query parameter: positive integers only. */
export const toProductId = toPositiveInteger;
