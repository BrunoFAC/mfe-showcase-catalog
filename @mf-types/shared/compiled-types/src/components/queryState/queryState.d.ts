import type { PropsWithChildren, ReactNode } from "react";
/** The part of a TanStack query result QueryState needs. */
export type QueryStateQuery = {
    isError: boolean;
    isLoading: boolean;
    refetch: () => unknown;
};
export type QueryStateProps = PropsWithChildren<{
    emptyTitle?: string;
    isEmpty?: boolean;
    query: QueryStateQuery;
    /** Placeholder shaped like the content (AppTableSkeleton, AppCardSkeleton); default: generic bars. */
    skeleton?: ReactNode;
    skeletonRows?: number;
}>;
/** Loading (skeleton) / error (retry) / empty / content switch used by every data screen. */
export declare function QueryState({ children, emptyTitle, isEmpty, query, skeleton, skeletonRows, }: QueryStateProps): string | number | bigint | boolean | Iterable<ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<ReactNode> | null | undefined> | import("react").JSX.Element | null | undefined;
