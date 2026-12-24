import { type PaginationProps } from "@mantine/core";
export type AppPaginationProps = PaginationProps & {
    testId?: string;
};
/** Page selector inside a labelled navigation landmark; every control has an accessible name. */
export declare function AppPagination({ testId, ...props }: AppPaginationProps): import("react").JSX.Element;
