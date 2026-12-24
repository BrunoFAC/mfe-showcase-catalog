import "./test.server";
import { CATALOG_NAMESPACE, localI18n } from "@i18n";
import { catalogDb } from "@mocks";
import { useProductListStore } from "@store";
import { registerNamespace } from "shared/i18n";
import { afterEach } from "vitest";
import { setupTestEnvironment } from "./setupTestEnvironment";

setupTestEnvironment();
registerNamespace(CATALOG_NAMESPACE, localI18n);

afterEach(() => {
	catalogDb.reset();
	useProductListStore.getState().reset();
});
