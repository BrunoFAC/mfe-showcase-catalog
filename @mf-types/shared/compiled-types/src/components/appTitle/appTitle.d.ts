import { type TitleProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppTitleProps = PropsWithChildren<TitleProps & {
    testId?: string;
}>;
/** Heading (h1–h6 through `order`). */
export declare function AppTitle({ children, testId, ...props }: AppTitleProps): import("react").JSX.Element;
