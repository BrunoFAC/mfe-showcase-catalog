import type { UseFetchQueryInput } from "./fetch.types";
import type { FetchError } from "./fetchError";
/** TanStack useQuery bound to a fetch namespace; the query key is [key, data]. */
export declare const useFetchQuery: <TInput, TOutput>({ data, key, method, namespace, onError, options, path, showLoading, }: UseFetchQueryInput<TInput, TOutput>) => import("@tanstack/react-query").UseQueryResult<TOutput, FetchError>;
