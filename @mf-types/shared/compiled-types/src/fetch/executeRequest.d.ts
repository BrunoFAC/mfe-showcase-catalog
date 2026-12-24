import type { FetchRequest } from "./fetch.types";
/** Runs one request through the namespace handlers: prepare → loader → fetch → error envelope. */
export declare const executeRequest: <TInput, TOutput>({ data, method, namespace, path, showLoading }: FetchRequest<TInput>, signal?: AbortSignal) => Promise<TOutput>;
