import type { ProductDto } from "@apiClient";
import { toCategoryName } from "@utils";
import { EMPTY_VALUE_PLACEHOLDER } from "shared/constants";
import type { CategoryDto } from "shared/types";
import { formatCurrency, formatDate, formatNumber } from "shared/utils";
import type { ProductDetail } from "./productDetail.types";

/** Maps a product from the service into the detail view, already formatted for display. */
export const toProductDetail = (product: ProductDto, categories: CategoryDto[]): ProductDetail => ({
	categoryName: toCategoryName(product.categoryId, categories),
	id: product.id,
	name: product.name ?? EMPTY_VALUE_PLACEHOLDER,
	price: formatCurrency(product.price),
	status: product.status,
	stock: formatNumber(product.stock),
	updatedAt: formatDate(product.updatedAt),
});
