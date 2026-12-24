import { describe, expect, it } from "vitest";
import { PRODUCT_FORM_DEFAULTS, productSchema } from "./product.model";

const VALID = { ...PRODUCT_FORM_DEFAULTS, categoryId: "books", name: "Refactoring", price: 45 };

const firstError = (value: unknown) => productSchema.safeParse(value).error?.issues[0]?.message;

describe("productSchema", () => {
	it("accepts a valid product and trims the name", () => {
		expect(productSchema.parse({ ...VALID, name: "  Refactoring  " }).name).toBe("Refactoring");
	});

	it.each([
		[{ name: "" }, "forms.product.name.required"],
		[{ name: "   " }, "forms.product.name.required"],
		[{ name: "x".repeat(81) }, "forms.product.name.tooLong"],
		[{ categoryId: "" }, "forms.product.category.required"],
		[{ price: -0.01 }, "forms.product.price.invalid"],
		[{ price: Number.NaN }, "forms.product.price.invalid"],
		[{ stock: -1 }, "forms.product.stock.invalid"],
		[{ stock: 1.5 }, "forms.product.stock.invalid"],
		[{ stock: Number.NaN }, "forms.product.stock.invalid"],
	])("rejects %o with %s", (override, message) => {
		expect(firstError({ ...VALID, ...override })).toBe(message);
	});

	it.each([[{ name: "x".repeat(80) }], [{ price: 0 }], [{ stock: 0 }]])(
		"accepts the boundary %o",
		(override) => {
			expect(productSchema.safeParse({ ...VALID, ...override }).success).toBe(true);
		},
	);
});
