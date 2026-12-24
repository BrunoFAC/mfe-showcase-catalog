import type { ReactNode } from "react";
export type AppEmptyStateProps = {
    action?: ReactNode;
    description?: string;
    testId?: string;
    title: string;
};
/** Centered message for empty results, errors and missing permissions. */
export declare function AppEmptyState({ action, description, testId, title }: AppEmptyStateProps): import("react").JSX.Element;
