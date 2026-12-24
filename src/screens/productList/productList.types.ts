import type { ProductStatus } from "@apiClient";

export type ProductRow = {
	categoryName: string;
	id: number;
	name: string;
	price: string;
	status: ProductStatus;
	stock: string;
};

export type ProductFiltersForm = {
	categoryId: string | null;
	search: string;
	status: string | null;
};

export const PRODUCT_LIST_COLUMN_IDS = {
	actions: "actions",
	category: "category",
	name: "name",
	price: "price",
	status: "status",
	stock: "stock",
} as const;
