import { type GroupProps } from "@mantine/core";
import type { PropsWithChildren } from "react";
export type AppGroupProps = PropsWithChildren<GroupProps & {
    testId?: string;
}>;
/** Horizontal layout with theme spacing. */
export declare function AppGroup({ children, testId, ...props }: AppGroupProps): import("react").JSX.Element;
