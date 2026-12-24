import { CATALOG_NAMESPACE } from "@i18n";
import { useTranslation } from "react-i18next";

/** Translation hook bound to the catalog namespace. */
export const useTranslationCatalog = () => useTranslation(CATALOG_NAMESPACE);
