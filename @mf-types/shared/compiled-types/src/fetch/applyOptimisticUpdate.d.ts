import type { QueryClient, QueryKey } from "@tanstack/react-query";
/** Restores the cache entries an optimistic update replaced. */
export type OptimisticRollback = () => void;
/**
 * Optimistic cache write: cancels in-flight fetches of every query matching `queryKey` (a full key or
 * a prefix such as a list key), snapshots them and writes the predicted data into the ones that hold
 * data. Returns the rollback, to call when the request fails.
 */
export declare const applyOptimisticUpdate: <TData>(queryClient: QueryClient, queryKey: QueryKey, predict: (current: TData) => TData) => Promise<OptimisticRollback>;
