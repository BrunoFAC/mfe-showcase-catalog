import { ModuleBoundary } from "shared/navigation";

/**
 * Route segments used INSIDE the catalog remote. They must NOT start with "/".
 * Empty string = the remote home, mounted at the boundary.
 */
export const Paths = {
	home: "",
	productCreate: "product-create",
	productDetail: "product-detail",
	productEdit: "product-edit",
} as const;

export type CatalogPath = (typeof Paths)[keyof typeof Paths];

/**
 * Prefixes a remote-local segment with the catalog boundary.
 * Used by the menu and by links into the catalog from other apps.
 */
export const toCatalogPath = (path: CatalogPath) =>
	path ? `${ModuleBoundary.catalog}/${path}` : ModuleBoundary.catalog;

/** Screens that keep "Products" highlighted in the lateral menu. */
export const RELATED_PATHS_PRODUCTS: readonly CatalogPath[] = [
	Paths.home,
	Paths.productCreate,
	Paths.productDetail,
	Paths.productEdit,
];
