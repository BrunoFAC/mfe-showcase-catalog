import type { ProductDto } from "@apiClient";

const UPDATED_AT = "2026-11-02T09:30:00.000Z";

const product = (
	id: number,
	name: string,
	categoryId: string,
	price: number,
	stock: number,
	status: ProductDto["status"] = "active",
): ProductDto => ({ categoryId, id, name, price, status, stock, updatedAt: UPDATED_AT });

/** Seed of the catalog mock DB (20 products). */
export const PRODUCT_FIXTURES: ProductDto[] = [
	product(1, "Wireless Keyboard", "electronics", 49.9, 35),
	product(2, "Gaming Mouse", "electronics", 39.5, 60),
	product(3, "USB-C Hub", "electronics", 29.99, 0),
	product(4, "Noise Cancelling Headphones", "electronics", 199, 12),
	product(5, "The Pragmatic Programmer", "books", 42, 18),
	product(6, "Clean Architecture", "books", 37.5, 9),
	product(7, "Design Systems Handbook", "books", 25, 0, "archived"),
	product(8, "Ceramic Coffee Mug", "home", 12.9, 120),
	product(9, "Desk Lamp", "home", 34.9, 22),
	product(10, "Linen Throw Blanket", "home", 59, 4, "archived"),
	product(11, "Yoga Mat", "sports", 24.9, 40),
	product(12, "Running Shoes", "sports", 89.9, 15),
	product(13, "Water Bottle", "sports", 14.5, 75),
	product(14, "Tennis Racket", "sports", 129, 3, "archived"),
	product(15, "Wooden Puzzle", "toys", 19.9, 30),
	product(16, "Building Blocks Set", "toys", 49, 25),
	product(17, "Remote Control Car", "toys", 69.9, 8),
	product(18, "Mechanical Keyboard", "electronics", 119, 10),
	product(19, "HD Webcam", "electronics", 59.9, 0),
	product(20, "Board Game Classics", "toys", 34, 14),
];
