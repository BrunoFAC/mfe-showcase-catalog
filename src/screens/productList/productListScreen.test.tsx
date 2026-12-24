import { useProductListStore } from "@store";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LOCATION_TEST_ID, renderScreen } from "@tests";
import { ROLES } from "shared/stores";
import { describe, expect, it } from "vitest";
import { ProductListScreen } from "./productListScreen";

const LIST_PATH = "/catalog";
const TABLE_NAME = "Lista de produtos";

describe("ProductListScreen", () => {
	it("lists the first page of products with localized categories and pagination", async () => {
		renderScreen(<ProductListScreen />, { path: LIST_PATH });

		const table = await screen.findByRole("table", { name: TABLE_NAME });
		expect(
			await within(table).findByRole("cell", { name: "Wireless Keyboard" }),
		).toBeInTheDocument();
		expect(within(table).getAllByRole("row")).toHaveLength(11);
		expect(
			(await within(table).findAllByRole("cell", { name: "Eletrónica" })).length,
		).toBeGreaterThan(0);
		expect(screen.getByRole("navigation", { name: "Paginação" })).toBeInTheDocument();
	});

	it("filters by name and keeps the filters in the list store", async () => {
		renderScreen(<ProductListScreen />, { path: LIST_PATH });

		await userEvent.type(await screen.findByRole("textbox", { name: "Pesquisar" }), "mouse");
		await userEvent.click(screen.getByRole("button", { name: "Filtrar" }));

		expect(await screen.findByRole("cell", { name: "Gaming Mouse" })).toBeInTheDocument();
		await waitFor(() =>
			expect(screen.queryByRole("cell", { name: "Wireless Keyboard" })).not.toBeInTheDocument(),
		);
		expect(useProductListStore.getState().filters.search).toBe("mouse");
	});

	it("shows the empty state when nothing matches", async () => {
		renderScreen(<ProductListScreen />, { path: LIST_PATH });

		await userEvent.type(await screen.findByRole("textbox", { name: "Pesquisar" }), "zzz");
		await userEvent.click(screen.getByRole("button", { name: "Filtrar" }));

		expect(await screen.findByText("Nenhum produto encontrado")).toBeInTheDocument();
	});

	it.each([
		[ROLES.operator, true],
		[ROLES.viewer, false],
	])("shows the create action to %s: %s", async (role, isVisible) => {
		renderScreen(<ProductListScreen />, { path: LIST_PATH, role });

		await screen.findByRole("table", { name: TABLE_NAME });
		expect(screen.queryByRole("button", { name: "Novo produto" }) !== null).toBe(isVisible);
	});

	it("opens the product detail", async () => {
		renderScreen(<ProductListScreen />, { path: LIST_PATH });

		await userEvent.click(await screen.findByRole("button", { name: "Ver Wireless Keyboard" }));

		await waitFor(() =>
			expect(screen.getByTestId(LOCATION_TEST_ID)).toHaveTextContent(
				"/catalog/product-detail?productId=1",
			),
		);
	});
});
