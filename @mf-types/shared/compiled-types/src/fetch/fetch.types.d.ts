import type { UseQueryOptions } from "@tanstack/react-query";
import type { FetchError } from "./fetchError";
export type FetchMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
export type FetchCacheConfig = {
    /** Seconds a query stays in memory after its last observer unmounts. */
    cacheTime: number;
    /** Seconds data is considered fresh. */
    staleTime: number;
};
export type FetchConfigs = {
    baseUrl: string;
    cache: FetchCacheConfig;
    headers?: Record<string, string>;
    /** Query retries (default 1); tests use 0. */
    retry?: number;
};
export type FetchRequestParts = {
    body: unknown;
    headers: Record<string, string>;
};
export type FetchLoadingInfo = {
    showLoading: boolean;
};
export type FetchHandlers = {
    onError?: (error: FetchError) => void;
    onRequestEnd?: (info: FetchLoadingInfo) => void;
    onRequestPrepare?: (parts: FetchRequestParts) => FetchRequestParts;
    onRequestStart?: (info: FetchLoadingInfo) => void;
};
/** Return true to propagate the error to the global FetchProvider onError handler. */
export type FetchErrorCallback = (error: FetchError) => boolean;
export type FetchRequest<TInput> = {
    data?: TInput;
    method: FetchMethod;
    namespace: string;
    path: string;
    showLoading?: boolean;
};
export type UseFetchQueryInput<TInput, TOutput> = FetchRequest<TInput> & {
    key: string;
    onError?: FetchErrorCallback;
    options?: Omit<UseQueryOptions<TOutput, FetchError>, "queryFn" | "queryKey" | "meta">;
};
export type UseFetchMutationInput = Omit<FetchRequest<never>, "data"> & {
    key: string;
    onError?: FetchErrorCallback;
};
export type FetchMeta = {
    onError?: FetchErrorCallback;
};
declare module "@tanstack/react-query" {
    interface Register {
        mutationMeta: FetchMeta;
        queryMeta: FetchMeta;
    }
}
