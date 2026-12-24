import type { AppTableProps } from "./appTable.types";
/**
 * Small-screen rendering of AppTable: one card per row, its label/value pairs in a vertical table, so
 * every pair has the same height and the values (text, tags, buttons) line up on the right.
 */
export declare function AppTableStacked<TRow>({ caption, columns, getRowKey, rows }: AppTableProps<TRow>): import("react").JSX.Element;
