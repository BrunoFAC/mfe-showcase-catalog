import { type StackProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppStackProps = PropsWithChildren<StackProps & {
    testId?: string;
}>;
/** Vertical layout with theme spacing. */
export declare function AppStack({ children, testId, ...props }: AppStackProps): import("react").JSX.Element;
