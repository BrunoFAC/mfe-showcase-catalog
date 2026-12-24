export type AppTimelineItem = {
    description?: string;
    id: string;
    title: string;
};
export type AppTimelineProps = {
    /** Index of the last reached item (0-based). */
    activeIndex: number;
    items: AppTimelineItem[];
    testId?: string;
};
/** Vertical timeline of events (e.g. an order's status history). */
export declare function AppTimeline({ activeIndex, items, testId }: AppTimelineProps): import("react").JSX.Element;
