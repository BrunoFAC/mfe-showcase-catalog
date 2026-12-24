import type { Pagination } from "../types";
/** Positive integer from a query parameter ("42" → 42); anything else → undefined. */
export declare const toPositiveInteger: (value: string | null) => number | undefined;
/** Number of pages of a paginated response (0 when empty). */
export declare const toTotalPages: ({ pageSize, totalItems }: Pagination) => number;
