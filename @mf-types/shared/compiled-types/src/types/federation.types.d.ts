import type { ComponentType, LazyExoticComponent } from "react";
import type { AppLanguage } from "../i18n";
import type { Role } from "../store";
/** A route a remote declares: a RELATIVE path segment, its (lazy) screen component and its minimum role. */
export type AppScreen = {
    Component: ComponentType | LazyExoticComponent<ComponentType>;
    /**
     * Lowest role allowed on the route (§12.5). The host redirects lower roles home before the screen
     * mounts. Omitted = any active role (host screens such as role selection).
     */
    minRole?: Role;
    path: string;
};
export type ScreensRecord = Record<string, AppScreen>;
export type MenuBuilderContext = {
    language: AppLanguage;
    pathname: string;
    role: Role | null;
};
export type LateralMenuSubItem = {
    /** Absolute paths that keep this entry highlighted (e.g. detail/edit screens). */
    relatedPaths: string[];
    text: string;
    url: string;
};
export type LateralMenuItem = {
    icon: ComponentType<{
        size?: number;
    }>;
    /** Globally unique across remotes; the host validates it. */
    identifier: string;
    subMenu?: {
        blocks: LateralMenuSubItem[];
    };
    text: string;
    url?: string;
};
export type LateralMenuConfig = {
    isMenuStatic: boolean;
    items: {
        block?: string;
        items: LateralMenuItem[];
    }[];
};
export type FederatedMenuBuilder = {
    build: (context: MenuBuilderContext) => LateralMenuConfig;
    id: string;
    match: (context: MenuBuilderContext) => boolean;
};
