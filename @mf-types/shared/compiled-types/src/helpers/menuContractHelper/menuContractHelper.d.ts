import type { FederatedMenuBuilder, MenuBuilderContext } from "../../types";
export type MenuContractOptions = {
    /** Absolute boundary every URL must live under ("/catalog"). */
    boundary: string;
    /** Remote name every identifier must be prefixed with ("catalog"). */
    remote: string;
};
/** Every role × language combination the menu builders must handle. */
export declare const MENU_CONTRACT_CONTEXTS: MenuBuilderContext[];
/** Contract of a remote's menu builders (§24.3); returns the violations found (empty = valid). */
export declare const getMenuContractViolations: (builders: FederatedMenuBuilder[], { boundary, remote }: MenuContractOptions) => string[];
