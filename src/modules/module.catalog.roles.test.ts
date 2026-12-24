import { ROLES } from "shared/stores";
import { describe, expect, it } from "vitest";
import { catalogModule } from "./module.catalog";

describe("catalogModule minimum roles (§12.5)", () => {
	it("opens list and detail to every role and create and edit to operators and above", () => {
		const minRoles = Object.fromEntries(
			Object.entries(catalogModule).map(([key, { minRole }]) => [key, minRole]),
		);

		expect(minRoles).toEqual({
			home: ROLES.viewer,
			productCreate: ROLES.operator,
			productDetail: ROLES.viewer,
			productEdit: ROLES.operator,
		});
	});
});
