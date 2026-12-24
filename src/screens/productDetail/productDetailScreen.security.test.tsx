import { screen } from "@testing-library/react";
import { renderScreen } from "@tests";
import { ROLES } from "shared/stores";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ProductDetailScreen } from "./productDetailScreen";

const detailPath = (productId: number | string) => `/catalog/product-detail?productId=${productId}`;
const RETRIEVE_PRODUCT_PATH = "/RetrieveProduct";

describe("ProductDetailScreen resource security (§12.5)", () => {
	afterEach(() => {
		vi.restoreAllMocks();
	});

	it("shows not found, without actions, for an unknown product", async () => {
		renderScreen(<ProductDetailScreen />, { path: detailPath(999), role: ROLES.admin });

		expect(await screen.findByTestId("not-found")).toBeInTheDocument();
		expect(screen.queryByRole("button", { name: "Eliminar" })).not.toBeInTheDocument();
	});

	it.each(["abc", "0", "-3", "1.5", ""])(
		"shows not found without a request for productId=%s",
		async (productId) => {
			const fetchSpy = vi.spyOn(globalThis, "fetch");
			renderScreen(<ProductDetailScreen />, { path: detailPath(productId) });

			expect(await screen.findByTestId("not-found")).toBeInTheDocument();
			const requested = fetchSpy.mock.calls.map(([input]) =>
				input instanceof Request ? input.url : String(input),
			);
			expect(requested.some((url) => url.endsWith(RETRIEVE_PRODUCT_PATH))).toBe(false);
		},
	);
});
