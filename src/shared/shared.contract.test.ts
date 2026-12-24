import type { RequestHandler } from "msw";
import { getMenuContractViolations, MENU_CONTRACT_CONTEXTS } from "shared/helpers";
import { ModuleBoundary } from "shared/navigation";
import { ROLES } from "shared/stores";
import type { FederatedMenuBuilder, ScreensRecord } from "shared/types";
import { describe, expect, it } from "vitest";
import * as exposed from "./index";

/** Must match the host's `declare module "catalog/shared"` (apps/host/src/types/federation.d.ts). */
type CatalogSharedContract = {
	catalogMenuBuilders: FederatedMenuBuilder[];
	catalogMockHandlers: RequestHandler[];
	catalogRoutes: ScreensRecord;
};

const contract: CatalogSharedContract = exposed;

describe("catalog ./shared contract", () => {
	it("exposes routes, menu builders and mock handlers", () => {
		expect(Object.keys(contract).sort()).toEqual([
			"catalogMenuBuilders",
			"catalogMockHandlers",
			"catalogRoutes",
		]);
		expect(Array.isArray(contract.catalogMockHandlers)).toBe(true);
	});

	it("keeps menu identifiers unique, prefixed and every URL under /catalog", () => {
		expect(
			getMenuContractViolations(contract.catalogMenuBuilders, {
				boundary: ModuleBoundary.catalog,
				remote: "catalog",
			}),
		).toEqual([]);
	});

	it("shows the Products entry to every role, translated", () => {
		for (const context of MENU_CONTRACT_CONTEXTS) {
			const [builder] = contract.catalogMenuBuilders;
			expect(builder?.match(context)).toBe(
				Object.values(ROLES).includes(context.role ?? ROLES.viewer),
			);
			const [entry] = builder?.build(context).items[0]?.items ?? [];
			expect(entry?.text).toBe(context.language === "pt" ? "Produtos" : "Products");
		}
	});
});
