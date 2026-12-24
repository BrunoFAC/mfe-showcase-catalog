import { PRODUCT_STATUS } from "@apiClient";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

export const NAME_MAX_LENGTH = 80;
export const MIN_PRICE = 0;
export const MIN_STOCK = 0;
export const PRICE_DECIMALS = 2;
const REQUIRED_LENGTH = 1;

const resources = {
	categoryRequired: "forms.product.category.required",
	nameRequired: "forms.product.name.required",
	nameTooLong: "forms.product.name.tooLong",
	priceInvalid: "forms.product.price.invalid",
	stockInvalid: "forms.product.stock.invalid",
} as const;

export const productSchema = z.object({
	categoryId: z.string().min(REQUIRED_LENGTH, resources.categoryRequired),
	name: z
		.string()
		.trim()
		.min(REQUIRED_LENGTH, resources.nameRequired)
		.max(NAME_MAX_LENGTH, resources.nameTooLong),
	price: z.number({ error: resources.priceInvalid }).min(MIN_PRICE, resources.priceInvalid),
	status: z.enum([PRODUCT_STATUS.active, PRODUCT_STATUS.archived]),
	stock: z
		.number({ error: resources.stockInvalid })
		.int(resources.stockInvalid)
		.min(MIN_STOCK, resources.stockInvalid),
});

export type ProductForm = z.infer<typeof productSchema>;

export const PRODUCT_FORM_DEFAULTS: ProductForm = {
	categoryId: "",
	name: "",
	price: MIN_PRICE,
	status: PRODUCT_STATUS.active,
	stock: MIN_STOCK,
};

/** Product create/edit form; error messages are i18n keys translated by the fields. */
export const useProductModel = (defaultValues: ProductForm = PRODUCT_FORM_DEFAULTS) =>
	useForm<ProductForm>({ defaultValues, mode: "onTouched", resolver: zodResolver(productSchema) });
