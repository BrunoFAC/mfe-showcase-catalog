import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@mantine/core/styles.css";
import "@mantine/dates/styles.css";
import "@mantine/notifications/styles.css";
import { type MantineProviderProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppThemeProviderProps = PropsWithChildren<{
    env?: MantineProviderProps["env"];
}>;
/**
 * Mantine provider with the app theme, design-system styles and the light/dark/system scheme (stored
 * in localStorage): the only Mantine root of the page, so host and remotes switch together.
 */
export declare function AppThemeProvider({ children, env }: AppThemeProviderProps): import("react").JSX.Element;
