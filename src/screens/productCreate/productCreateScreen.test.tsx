import { catalogDb } from "@mocks";
import { screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LOCATION_TEST_ID, renderScreen } from "@tests";
import { ROLES } from "shared/stores";
import { describe, expect, it } from "vitest";
import { ProductCreateScreen } from "./productCreateScreen";

const CREATE_PATH = "/catalog/product-create";

describe("ProductCreateScreen", () => {
	it("validates the required fields before saving", async () => {
		renderScreen(<ProductCreateScreen />, { path: CREATE_PATH });

		await userEvent.click(await screen.findByRole("button", { name: "Guardar" }));

		expect(await screen.findByText("Indique o nome.")).toBeInTheDocument();
		expect(screen.getByText("Escolha uma categoria.")).toBeInTheDocument();
		expect(screen.getByTestId(LOCATION_TEST_ID)).toHaveTextContent(CREATE_PATH);
	});

	it("creates the product and opens its detail", async () => {
		renderScreen(<ProductCreateScreen />, { path: CREATE_PATH });

		await userEvent.type(await screen.findByRole("textbox", { name: "Nome" }), "Refactoring");
		await userEvent.click(screen.getByRole("textbox", { name: "Categoria" }));
		await userEvent.click(await screen.findByRole("option", { name: "Livros" }));
		const price = screen.getByRole("textbox", { name: "Preço" });
		await userEvent.clear(price);
		await userEvent.type(price, "45");
		await userEvent.click(screen.getByRole("button", { name: "Guardar" }));

		await waitFor(() =>
			expect(screen.getByTestId(LOCATION_TEST_ID)).toHaveTextContent(
				"/catalog/product-detail?productId=21",
			),
		);
		expect(catalogDb.find(21)).toMatchObject({
			categoryId: "books",
			name: "Refactoring",
			price: 45,
		});
	});

	it("shows no permission to viewers", async () => {
		renderScreen(<ProductCreateScreen />, { path: CREATE_PATH, role: ROLES.viewer });

		expect(await screen.findByText("Sem permissão")).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Guardar" })).not.toBeInTheDocument();
	});
});
