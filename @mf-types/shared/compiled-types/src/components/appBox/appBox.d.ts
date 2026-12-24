import { type PaperProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppBoxProps = PropsWithChildren<PaperProps & {
    testId?: string;
}>;
/** Surface that groups content. */
export declare function AppBox({ children, testId, ...props }: AppBoxProps): import("react").JSX.Element;
