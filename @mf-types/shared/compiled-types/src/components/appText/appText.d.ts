import { type TextProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppTextProps = PropsWithChildren<TextProps & {
    id?: string;
    testId?: string;
}>;
/** Body text. */
export declare function AppText({ children, testId, ...props }: AppTextProps): import("react").JSX.Element;
