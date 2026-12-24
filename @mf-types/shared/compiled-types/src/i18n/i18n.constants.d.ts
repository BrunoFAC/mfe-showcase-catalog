export declare const SUPPORTED_LANGUAGES: {
    readonly en: "en";
    readonly pt: "pt";
};
export type AppLanguage = (typeof SUPPORTED_LANGUAGES)[keyof typeof SUPPORTED_LANGUAGES];
export declare const DEFAULT_LANGUAGE: AppLanguage;
/** i18next namespace of the shared remote. */
export declare const SHARED_NAMESPACE = "shared";
/** Translations of one namespace: one flat dictionary per supported language. */
export type NamespaceResources = Record<AppLanguage, Readonly<Record<string, string>>>;
export declare const isAppLanguage: (value: unknown) => value is AppLanguage;
/** Narrows any language tag ("en-GB", null) to a supported language, falling back to the default. */
export declare const toAppLanguage: (value?: string | null) => AppLanguage;
