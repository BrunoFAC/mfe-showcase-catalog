import { describe, expect, it } from "vitest";
import { toProductForm } from "./productForm.mapper";

const PRODUCT = {
	categoryId: "books",
	id: 5,
	name: "Clean Code",
	price: 42,
	status: "archived",
	stock: 3,
	updatedAt: "2026-11-02T09:30:00.000Z",
} as const;

describe("toProductForm", () => {
	it("copies the editable fields", () => {
		expect(toProductForm(PRODUCT)).toEqual({
			categoryId: "books",
			name: "Clean Code",
			price: 42,
			status: "archived",
			stock: 3,
		});
	});

	it("falls back to the defaults for missing values", () => {
		expect(toProductForm({ ...PRODUCT, name: null, price: null, stock: null })).toMatchObject({
			name: "",
			price: 0,
			stock: 0,
		});
	});
});
