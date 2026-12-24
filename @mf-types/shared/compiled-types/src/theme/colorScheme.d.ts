import { type MantineColorScheme } from "@mantine/core";
/** localStorage key of the color scheme choice (host/public/colorScheme.js reads the same key). */
export declare const COLOR_SCHEME_STORAGE_KEY = "acme.colorScheme";
/** The three choices of the theme menu (ADR-018). */
export declare const COLOR_SCHEMES: {
    readonly auto: "auto";
    readonly dark: "dark";
    readonly light: "light";
};
/** A first visit follows the operating system. */
export declare const DEFAULT_COLOR_SCHEME: MantineColorScheme;
/** Attribute Mantine reads on <html> to pick the light or dark CSS variables. */
export declare const COLOR_SCHEME_ATTRIBUTE = "data-mantine-color-scheme";
type ResolvedColorScheme = typeof COLOR_SCHEMES.light | typeof COLOR_SCHEMES.dark;
/** Persists the choice under COLOR_SCHEME_STORAGE_KEY; shared by every app of the page. */
export declare const colorSchemeManager: import("@mantine/core").MantineColorSchemeManager;
/** The scheme to paint: the stored light/dark choice, else the system preference. */
export declare const resolveColorScheme: (stored: string | null, prefersDark: boolean) => ResolvedColorScheme;
/**
 * Applies the stored scheme to <html> before React renders (standalone remotes; the host does the
 * same from public/colorScheme.js), so the page never flashes the other scheme.
 */
export declare const applyStoredColorScheme: () => void;
export {};
