import { PRODUCT_STATUS } from "@apiClient";
import { PRODUCT_STATUS_LABEL_KEYS } from "@constants";
import { useTranslationCatalog } from "@hooks";
import type { SelectOption } from "@utils";
import type { FormEvent } from "react";
import { Controller, type UseFormReturn } from "react-hook-form";
import { AppButton, AppGroup, AppInput, AppSelect } from "shared/components";
import type { ProductFiltersForm } from "../productList.types";

export type ProductFiltersBlockProps = {
	categoryOptions: SelectOption[];
	model: UseFormReturn<ProductFiltersForm>;
	onClear: () => void;
	onSubmit: (event: FormEvent<HTMLFormElement>) => void;
};

const resources = {
	any: "screens.productList.filters.any",
	category: "products.fields.category",
	clear: "screens.productList.filters.clear",
	search: "screens.productList.filters.search",
	searchPlaceholder: "screens.productList.filters.searchPlaceholder",
	status: "products.fields.status",
	submit: "screens.productList.filters.submit",
} as const;

/** Search, category and status filters of the product list. */
export function ProductFiltersBlock({
	categoryOptions,
	model,
	onClear,
	onSubmit,
}: ProductFiltersBlockProps) {
	const { t } = useTranslationCatalog();
	const statusOptions = Object.values(PRODUCT_STATUS).map((status) => ({
		label: t(PRODUCT_STATUS_LABEL_KEYS[status]),
		value: status,
	}));

	return (
		<form noValidate onSubmit={onSubmit}>
			<AppGroup align="flex-end" gap="sm" wrap="wrap">
				<Controller
					control={model.control}
					name="search"
					render={({ field }) => (
						<AppInput
							{...field}
							label={t(resources.search)}
							placeholder={t(resources.searchPlaceholder)}
						/>
					)}
				/>
				<Controller
					control={model.control}
					name="categoryId"
					render={({ field }) => (
						<AppSelect
							clearable
							data={categoryOptions}
							label={t(resources.category)}
							name={field.name}
							onChange={field.onChange}
							placeholder={t(resources.any)}
							ref={field.ref}
							value={field.value}
						/>
					)}
				/>
				<Controller
					control={model.control}
					name="status"
					render={({ field }) => (
						<AppSelect
							clearable
							data={statusOptions}
							label={t(resources.status)}
							name={field.name}
							onChange={field.onChange}
							placeholder={t(resources.any)}
							ref={field.ref}
							value={field.value}
						/>
					)}
				/>
				<AppButton type="submit">{t(resources.submit)}</AppButton>
				<AppButton onClick={onClear} variant="default">
					{t(resources.clear)}
				</AppButton>
			</AppGroup>
		</form>
	);
}
