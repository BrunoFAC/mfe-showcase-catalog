import type { LateralMenuItem } from "../../types";
/** An entry is active on its own URL or on any of its related paths. */
export declare const isEntryActive: (pathname: string, url?: string, relatedPaths?: readonly string[]) => boolean;
/** An item is active when it, or any entry of its sub-menu, is active. */
export declare const isItemActive: (item: LateralMenuItem, pathname: string) => boolean;
