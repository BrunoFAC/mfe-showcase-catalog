import { type PropsWithChildren } from "react";
import type { FetchConfigs, FetchHandlers } from "./fetch.types";
export type FetchProviderProps = PropsWithChildren<{
    configs: FetchConfigs;
    handlers: FetchHandlers;
    namespace: string;
}>;
/** Registers a fetch namespace and owns the single QueryClient of the page. */
export declare function FetchProvider({ children, configs, handlers, namespace }: FetchProviderProps): import("react").JSX.Element;
