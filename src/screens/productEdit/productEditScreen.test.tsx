import { catalogDb } from "@mocks";
import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { LOCATION_TEST_ID, renderScreen } from "@tests";
import { describe, expect, it } from "vitest";
import { ProductEditScreen } from "./productEditScreen";

const EDIT_PATH = "/catalog/product-edit?productId=1";

describe("ProductEditScreen", () => {
	it("prefills the form and saves the changes", async () => {
		renderScreen(<ProductEditScreen />, { path: EDIT_PATH });

		const name = await screen.findByRole("textbox", { name: "Nome" });
		expect(name).toHaveValue("Wireless Keyboard");
		await userEvent.clear(name);
		await userEvent.type(name, "Wireless Keyboard Pro");
		await userEvent.click(screen.getByRole("button", { name: "Guardar" }));

		await waitFor(() =>
			expect(screen.getByTestId(LOCATION_TEST_ID)).toHaveTextContent(
				"/catalog/product-detail?productId=1",
			),
		);
		expect(catalogDb.find(1)?.name).toBe("Wireless Keyboard Pro");
	});

	it("asks before leaving with unsaved changes", async () => {
		renderScreen(<ProductEditScreen />, { path: EDIT_PATH });

		await userEvent.type(await screen.findByRole("textbox", { name: "Nome" }), " X");
		await userEvent.click(screen.getByRole("button", { name: "Cancelar" }));

		const dialog = await screen.findByRole("dialog", { name: "Alterações por guardar" });
		await userEvent.click(within(dialog).getByRole("button", { name: "Continuar a editar" }));

		await waitFor(() => expect(screen.queryByRole("dialog")).not.toBeInTheDocument());
		expect(screen.getByTestId(LOCATION_TEST_ID)).toHaveTextContent(EDIT_PATH);
	});
});
