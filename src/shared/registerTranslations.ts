import { CATALOG_NAMESPACE, localI18n } from "@i18n";
import { registerNamespace } from "shared/i18n";

// The remote registers its namespace when its "./shared" module is evaluated (§22).
registerNamespace(CATALOG_NAMESPACE, localI18n);
