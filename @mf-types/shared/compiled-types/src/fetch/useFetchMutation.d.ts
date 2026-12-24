import type { UseFetchMutationInput } from "./fetch.types";
import type { FetchError } from "./fetchError";
/** TanStack useMutation bound to a fetch namespace. */
export declare const useFetchMutation: <TInput, TOutput>({ key, method, namespace, onError, path, showLoading, }: UseFetchMutationInput) => import("@tanstack/react-query").UseMutationResult<TOutput, FetchError, TInput, unknown>;
