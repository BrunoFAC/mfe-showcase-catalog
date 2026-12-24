import { type CardProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppCardProps = PropsWithChildren<CardProps & {
    testId?: string;
}>;
/** Bordered card. */
export declare function AppCard({ children, testId, withBorder, ...props }: AppCardProps): import("react").JSX.Element;
