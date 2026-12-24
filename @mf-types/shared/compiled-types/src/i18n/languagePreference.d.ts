import { type AppLanguage } from "./i18n.constants";
/** Query parameter that forces the language (?language=en). */
export declare const LANGUAGE_QUERY_PARAM = "language";
export declare const LANGUAGE_STORAGE_KEY = "acme.language";
/** Language of a new page: ?language= first, then the stored preference, then the default (§19). */
export declare const resolveInitialLanguage: (search?: string, stored?: string | null) => AppLanguage;
/** Remembers the chosen language; storage failures (private mode) keep the in-memory value. */
export declare const persistLanguage: (language: AppLanguage) => void;
