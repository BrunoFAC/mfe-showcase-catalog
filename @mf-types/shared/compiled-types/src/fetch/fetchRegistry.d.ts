import type { FetchConfigs, FetchHandlers } from "./fetch.types";
export type FetchNamespace = {
    configs: FetchConfigs;
    handlers: FetchHandlers;
};
export declare const registerFetchNamespace: (name: string, namespace: FetchNamespace) => void;
export declare const getFetchNamespace: (name: string) => FetchNamespace;
