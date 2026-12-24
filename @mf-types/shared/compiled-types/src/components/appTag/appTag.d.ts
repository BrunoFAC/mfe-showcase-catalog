import { type BadgeProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppTagProps = PropsWithChildren<BadgeProps & {
    testId?: string;
}>;
/** Status tag. */
export declare function AppTag({ children, color, testId, variant, ...props }: AppTagProps): import("react").JSX.Element;
