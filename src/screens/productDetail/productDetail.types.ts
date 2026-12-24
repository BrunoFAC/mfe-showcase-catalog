import type { ProductStatus } from "@apiClient";

export type ProductDetail = {
	categoryName: string;
	id: number;
	name: string;
	price: string;
	status: ProductStatus;
	stock: string;
	updatedAt: string;
};
