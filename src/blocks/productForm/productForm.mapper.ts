import type { ProductDto } from "@apiClient";
import { PRODUCT_FORM_DEFAULTS, type ProductForm } from "./product.model";

/** Prefills the edit form; missing values fall back to the create defaults. */
export const toProductForm = (product: ProductDto): ProductForm => ({
	categoryId: product.categoryId,
	name: product.name ?? PRODUCT_FORM_DEFAULTS.name,
	price: product.price ?? PRODUCT_FORM_DEFAULTS.price,
	status: product.status,
	stock: product.stock ?? PRODUCT_FORM_DEFAULTS.stock,
});
