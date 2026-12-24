import { type ComponentType, lazy } from "react";
import { ROLES } from "shared/stores";
import type { AppScreen } from "shared/types";
import { Paths } from "../utils";

type CatalogModule = {
	home: AppScreen;
	productCreate: AppScreen;
	productDetail: AppScreen;
	productEdit: AppScreen;
};

/**
 * Lazy route component loaded from one screen file, so each screen gets its own chunk. Never import the
 * screens barrel here: one dynamic import of it would put every screen in the same chunk.
 */
const lazyScreen = <TName extends string, TModule extends Record<TName, ComponentType>>(
	load: () => Promise<TModule>,
	screenName: TName,
) => lazy(() => load().then((module) => ({ default: module[screenName] })));

/** Catalog routes with the lowest role allowed on each (§12.5); the host enforces `minRole`. */
export const catalogModule: CatalogModule = {
	home: {
		Component: lazyScreen(
			() => import("../screens/productList/productListScreen"),
			"ProductListScreen",
		),
		minRole: ROLES.viewer,
		path: Paths.home,
	},
	productCreate: {
		Component: lazyScreen(
			() => import("../screens/productCreate/productCreateScreen"),
			"ProductCreateScreen",
		),
		minRole: ROLES.operator,
		path: Paths.productCreate,
	},
	productDetail: {
		Component: lazyScreen(
			() => import("../screens/productDetail/productDetailScreen"),
			"ProductDetailScreen",
		),
		minRole: ROLES.viewer,
		path: Paths.productDetail,
	},
	productEdit: {
		Component: lazyScreen(
			() => import("../screens/productEdit/productEditScreen"),
			"ProductEditScreen",
		),
		minRole: ROLES.operator,
		path: Paths.productEdit,
	},
};
