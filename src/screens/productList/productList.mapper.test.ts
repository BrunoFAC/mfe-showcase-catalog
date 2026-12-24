import { describe, expect, it } from "vitest";
import {
	toFiltersForm,
	toProductListFilters,
	toProductRow,
	toRetrieveProductsInput,
	toTotalPages,
} from "./productList.mapper";

const CATEGORIES = [{ id: "books", name: "Livros" }];
const PRODUCT = {
	categoryId: "books",
	id: 5,
	name: "Clean Code",
	price: 42,
	status: "active",
	stock: 1200,
	updatedAt: "2026-11-02T09:30:00.000Z",
} as const;
const NO_FILTERS = { categoryId: null, search: "", status: null };

describe("toProductRow", () => {
	it("formats the product for the table", () => {
		expect(toProductRow(PRODUCT, CATEGORIES)).toEqual({
			categoryName: "Livros",
			id: 5,
			name: "Clean Code",
			price: expect.stringMatching(/^42,00\s€$/),
			status: "active",
			stock: expect.stringMatching(/^1\s?200$/),
		});
	});

	it.each([
		[{ name: null }, "name", "—"],
		[{ price: null }, "price", "—"],
		[{ stock: null }, "stock", "—"],
		[{ categoryId: "unknown" }, "categoryName", "—"],
	] as const)("renders the placeholder for %o", (override, field, expected) => {
		expect(toProductRow({ ...PRODUCT, ...override }, CATEGORIES)[field]).toBe(expected);
	});
});

describe("toRetrieveProductsInput", () => {
	it("sends only the pagination when no filter is set", () => {
		expect(toRetrieveProductsInput(NO_FILTERS, 1)).toEqual({
			pagination: { pageNumber: 1, pageSize: 10 },
		});
	});

	it("sends every set filter, with the search trimmed", () => {
		expect(
			toRetrieveProductsInput({ categoryId: "books", search: "  code ", status: "archived" }, 3),
		).toEqual({
			categoryId: "books",
			pagination: { pageNumber: 3, pageSize: 10 },
			search: "code",
			status: "archived",
		});
	});

	it("ignores a whitespace-only search", () => {
		expect(toRetrieveProductsInput({ ...NO_FILTERS, search: "   " }, 1)).not.toHaveProperty(
			"search",
		);
	});
});

describe("toTotalPages", () => {
	it.each([
		[{ pageNumber: 1, pageSize: 10, totalItems: 20 }, 2],
		[{ pageNumber: 1, pageSize: 10, totalItems: 21 }, 3],
		[{ pageNumber: 1, pageSize: 10, totalItems: 0 }, 0],
		[{ pageNumber: 1, pageSize: 0, totalItems: 5 }, 0],
	])("%o → %i pages", (pagination, expected) => {
		expect(toTotalPages(pagination)).toBe(expected);
	});
});

describe("filters form mapping", () => {
	it("round-trips the stored filters", () => {
		const filters = { categoryId: "books", search: "code", status: "active" } as const;
		expect(toProductListFilters(toFiltersForm(filters))).toEqual(filters);
	});

	it.each([
		[
			{ categoryId: "", search: " x ", status: "deleted" },
			{ categoryId: null, search: "x", status: null },
		],
		[{ categoryId: null, search: "", status: null }, NO_FILTERS],
	])("normalizes %o", (form, expected) => {
		expect(toProductListFilters(form)).toEqual(expected);
	});
});
