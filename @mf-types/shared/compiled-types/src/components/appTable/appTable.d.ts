import type { AppTableProps } from "./appTable.types";
/** Data table; below the `sm` breakpoint it renders the rows as stacked cards (§23). */
export declare function AppTable<TRow>({ caption, columns, getRowKey, rows, testId }: AppTableProps<TRow>): import("react").JSX.Element;
