export type AppTableSkeletonProps = {
    /** Number of columns of the table it stands in for (one line per column in each card). */
    columnCount: number;
    /** Placeholder rows (cards on small screens). */
    rowCount?: number;
};
/** Loading placeholder shaped like AppTable: table rows on wide screens, stacked cards below `sm`. */
export declare function AppTableSkeleton({ columnCount, rowCount, }: AppTableSkeletonProps): import("react").JSX.Element;
