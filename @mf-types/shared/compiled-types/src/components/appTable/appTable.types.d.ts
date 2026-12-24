import type { ReactNode } from "react";
export type AppTableColumn<TRow> = {
    header: string;
    id: string;
    render: (row: TRow) => ReactNode;
};
export type AppTableProps<TRow> = {
    /** Accessible caption describing the table. */
    caption: string;
    columns: AppTableColumn<TRow>[];
    getRowKey: (row: TRow) => string | number;
    rows: TRow[];
    testId?: string;
};
