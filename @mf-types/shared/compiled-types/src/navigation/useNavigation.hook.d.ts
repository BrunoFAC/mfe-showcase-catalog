import { type NavigateOptions } from "react-router";
/** Resolves a relative segment against the boundary of the current path. Absolute paths pass through. */
export declare const resolvePath: (input: string, pathname?: string) => string;
/** True when the destination belongs to a remote that did not load. */
export declare const shouldBreakNavigation: (destination: string, loadedRemotes: Record<string, boolean>) => boolean;
/** Navigation that understands hybrid routes, blocks unloaded remotes and runs the middlewares. */
export declare const useNavigation: () => {
    back: () => void;
    navigate: (input: string, options?: NavigateOptions) => Promise<void>;
};
