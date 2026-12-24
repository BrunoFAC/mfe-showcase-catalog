import { localI18n } from "@i18n";
import { Paths, RELATED_PATHS_PRODUCTS, toCatalogPath } from "@utils";
import { IconPackage } from "shared/icons";
import { ROLES } from "shared/stores";
import type { FederatedMenuBuilder } from "shared/types";

const MENU_ROLES = [ROLES.viewer, ROLES.operator, ROLES.admin] as const;
const MENU_ID = "catalog";
const PRODUCTS_IDENTIFIER = "catalog-products";

/** Catalog lateral menu. URLs are absolute (boundary-prefixed) because the host renders the menu. */
export const catalogMenuBuilders: FederatedMenuBuilder[] = [
	{
		build: ({ language }) => {
			const dictionary = localI18n[language];

			return {
				isMenuStatic: false,
				items: [
					{
						items: [
							{
								icon: IconPackage,
								identifier: PRODUCTS_IDENTIFIER,
								subMenu: {
									blocks: [
										{
											relatedPaths: RELATED_PATHS_PRODUCTS.map(toCatalogPath),
											text: dictionary["lateralMenu.products.list"],
											url: toCatalogPath(Paths.home),
										},
									],
								},
								text: dictionary["lateralMenu.products"],
							},
						],
					},
				],
			};
		},
		id: MENU_ID,
		match: ({ role }) => MENU_ROLES.some((allowed) => allowed === role),
	},
];
