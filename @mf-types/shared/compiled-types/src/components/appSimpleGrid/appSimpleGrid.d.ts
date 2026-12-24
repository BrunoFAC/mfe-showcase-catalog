import { type SimpleGridProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppSimpleGridProps = PropsWithChildren<SimpleGridProps & {
    testId?: string;
}>;
/** Responsive equal-width grid. */
export declare function AppSimpleGrid({ children, testId, ...props }: AppSimpleGridProps): import("react").JSX.Element;
