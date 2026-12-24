import { describe, expect, it } from "vitest";
import { toCategoryName, toCategoryOptions, toProductId } from "./products.utils";

const CATEGORIES = [{ id: "books", name: "Livros" }];

describe("products utils", () => {
	it.each([
		["books", "Livros"],
		["unknown", "—"],
	])("names category %s as %s", (id, expected) => {
		expect(toCategoryName(id, CATEGORIES)).toBe(expected);
	});

	it("maps categories to select options", () => {
		expect(toCategoryOptions(CATEGORIES)).toEqual([{ label: "Livros", value: "books" }]);
	});

	it.each([
		["42", 42],
		["1", 1],
		["0", undefined],
		["-3", undefined],
		["4.2", undefined],
		["abc", undefined],
		["", undefined],
		[null, undefined],
	])("reads product id %s as %s", (value, expected) => {
		expect(toProductId(value)).toBe(expected);
	});
});
