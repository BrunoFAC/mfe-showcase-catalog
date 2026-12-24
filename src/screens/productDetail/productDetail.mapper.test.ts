import { describe, expect, it } from "vitest";
import { toProductDetail } from "./productDetail.mapper";

const PRODUCT = {
	categoryId: "home",
	id: 9,
	name: "Desk Lamp",
	price: 34.9,
	status: "active",
	stock: 22,
	updatedAt: "2026-11-02T09:30:00.000Z",
} as const;

describe("toProductDetail", () => {
	it("formats every field", () => {
		expect(toProductDetail(PRODUCT, [{ id: "home", name: "Casa" }])).toEqual({
			categoryName: "Casa",
			id: 9,
			name: "Desk Lamp",
			price: expect.stringMatching(/^34,90\s€$/),
			status: "active",
			stock: "22",
			updatedAt: expect.stringContaining("2026"),
		});
	});

	it.each([
		[{ name: null }, "name"],
		[{ price: null }, "price"],
		[{ stock: null }, "stock"],
		[{ updatedAt: "not-a-date" }, "updatedAt"],
	] as const)("renders the placeholder for %o", (override, field) => {
		expect(toProductDetail({ ...PRODUCT, ...override }, [])[field]).toBe("—");
	});
});
