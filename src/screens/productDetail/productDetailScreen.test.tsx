import { catalogDb } from "@mocks";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LOCATION_TEST_ID, renderScreen } from "@tests";
import { ROLES } from "shared/stores";
import { describe, expect, it } from "vitest";
import { ProductDetailScreen } from "./productDetailScreen";

const DETAIL_PATH = "/catalog/product-detail?productId=1";
const PRODUCT_NAME = "Wireless Keyboard";

const location = () => screen.getByTestId(LOCATION_TEST_ID);

describe("ProductDetailScreen", () => {
	it.each([
		[ROLES.viewer, { delete: false, edit: false, order: false }],
		[ROLES.operator, { delete: false, edit: true, order: true }],
		[ROLES.admin, { delete: true, edit: true, order: true }],
	])("shows the actions allowed for %s", async (role, visible) => {
		renderScreen(<ProductDetailScreen />, { path: DETAIL_PATH, role });

		expect(await screen.findByRole("heading", { name: PRODUCT_NAME })).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Editar" }) !== null).toBe(visible.edit);
		expect(screen.queryByRole("button", { name: "Criar encomenda" }) !== null).toBe(visible.order);
		expect(screen.queryByRole("button", { name: "Eliminar" }) !== null).toBe(visible.delete);
	});

	it("asks for confirmation, deletes the product and returns to the list", async () => {
		renderScreen(<ProductDetailScreen />, { path: DETAIL_PATH, role: ROLES.admin });

		await userEvent.click(await screen.findByRole("button", { name: "Eliminar" }));
		const dialog = await screen.findByRole("dialog", { name: "Eliminar produto" });
		expect(within(dialog).getByText(new RegExp(PRODUCT_NAME))).toBeInTheDocument();
		await userEvent.click(within(dialog).getByRole("button", { name: "Eliminar" }));

		await waitFor(() => expect(location()).toHaveTextContent(/^\/catalog$/));
		expect(catalogDb.find(1)).toBeUndefined();
	});

	it("keeps the product when the deletion is cancelled", async () => {
		renderScreen(<ProductDetailScreen />, { path: DETAIL_PATH, role: ROLES.admin });

		await userEvent.click(await screen.findByRole("button", { name: "Eliminar" }));
		const dialog = await screen.findByRole("dialog", { name: "Eliminar produto" });
		await userEvent.click(within(dialog).getByRole("button", { name: "Cancelar" }));

		await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
		expect(catalogDb.find(1)).toBeDefined();
		expect(location()).toHaveTextContent(DETAIL_PATH);
	});

	it("opens the orders create screen for this product (cross-remote)", async () => {
		renderScreen(<ProductDetailScreen />, { path: DETAIL_PATH });

		await userEvent.click(await screen.findByRole("button", { name: "Criar encomenda" }));

		await waitFor(() => expect(location()).toHaveTextContent("/orders/order-create?productId=1"));
	});

	it("shows not found without a product id", async () => {
		renderScreen(<ProductDetailScreen />, { path: "/catalog/product-detail" });
		expect(await screen.findByTestId("not-found")).toBeInTheDocument();
	});

	it("shows not found for an unknown product", async () => {
		renderScreen(<ProductDetailScreen />, { path: "/catalog/product-detail?productId=999" });
		expect(await screen.findByTestId("not-found")).toBeInTheDocument();
	});
});
