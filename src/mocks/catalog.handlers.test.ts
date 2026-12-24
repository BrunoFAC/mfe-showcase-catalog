import { TEST_API_BASE_URL } from "@tests";
import { EMPLOYEE_FIXTURE } from "shared/mocks";
import { encodeSessionToken, ROLES, type Role } from "shared/stores";
import { describe, expect, it } from "vitest";
import { catalogDb } from "./catalog.db";

const tokenFor = (role: Role) => encodeSessionToken({ employeeId: EMPLOYEE_FIXTURE.id, role });

const post = async (
	operation: string,
	data: unknown,
	token: string | null = tokenFor(ROLES.admin),
) => {
	const headers: Record<string, string> = { "Content-Type": "application/json" };
	if (token) headers.Authorization = `Bearer ${token}`;
	const response = await fetch(`${TEST_API_BASE_URL}/api/rpc/${operation}`, {
		body: JSON.stringify({ data }),
		headers,
		method: "POST",
	});
	return {
		body: (await response.json()) as { data?: unknown; metadata: unknown },
		status: response.status,
	};
};

const FIRST_PAGE = { pageNumber: 1, pageSize: 10 };
const PRODUCT_INPUT = {
	categoryId: "books",
	name: "Refactoring",
	price: 45,
	status: "active",
	stock: 5,
};

describe("catalogHandlers", () => {
	it("filters by search, category and status and paginates", async () => {
		const all = await post("RetrieveProducts", { pagination: FIRST_PAGE });
		const keyboards = await post("RetrieveProducts", {
			pagination: FIRST_PAGE,
			search: "KEYBOARD",
		});
		const archivedBooks = await post("RetrieveProducts", {
			categoryId: "books",
			pagination: FIRST_PAGE,
			status: "archived",
		});

		expect(all.body.data).toMatchObject({ pagination: { totalItems: 20 } });
		expect((all.body.data as { items: unknown[] }).items).toHaveLength(10);
		expect(keyboards.body.data).toMatchObject({ pagination: { totalItems: 2 } });
		expect(archivedBooks.body.data).toMatchObject({ items: [{ id: 7 }] });
	});

	it("creates, updates and deletes products in the in-memory DB", async () => {
		const created = await post("CreateProduct", PRODUCT_INPUT);
		expect(created.body.data).toMatchObject({ ...PRODUCT_INPUT, id: 21 });

		await post("UpdateProduct", { ...PRODUCT_INPUT, price: 40, productId: 21 });
		expect(catalogDb.find(21)?.price).toBe(40);

		await post("DeleteProduct", { productId: 21 });
		expect(catalogDb.find(21)).toBeUndefined();
	});

	it.each([
		["RetrieveProduct", { productId: 999 }, 404],
		["RetrieveProduct", { productId: "1" }, 400],
		["CreateProduct", { categoryId: "", name: "", price: -1, status: "active", stock: 1.5 }, 400],
		["RetrieveProducts", { pagination: { pageNumber: 0, pageSize: 10 } }, 400],
	])("%s with %o answers %i", async (operation, data, status) => {
		expect((await post(operation, data)).status).toBe(status);
	});
});

describe("catalogHandlers security (§29)", () => {
	it.each([[null], ["fake-token"]])(
		"answers 401 without a valid session token (%s)",
		async (token) => {
			expect((await post("RetrieveProducts", { pagination: FIRST_PAGE }, token)).status).toBe(401);
		},
	);

	it.each([
		["CreateProduct", PRODUCT_INPUT, ROLES.viewer, 403],
		["UpdateProduct", { ...PRODUCT_INPUT, productId: 1 }, ROLES.viewer, 403],
		["DeleteProduct", { productId: 1 }, ROLES.viewer, 403],
		["DeleteProduct", { productId: 1 }, ROLES.operator, 403],
		["RetrieveProduct", { productId: 1 }, ROLES.viewer, 200],
		["UpdateProduct", { ...PRODUCT_INPUT, productId: 1 }, ROLES.operator, 200],
	])("%s with %o as %s answers %i", async (operation, data, role, status) => {
		expect((await post(operation, data, tokenFor(role))).status).toBe(status);
	});

	it("keeps the product when a non-admin tries to delete it", async () => {
		await post("DeleteProduct", { productId: 2 }, tokenFor(ROLES.operator));
		expect(catalogDb.find(2)).toBeDefined();
	});
});
