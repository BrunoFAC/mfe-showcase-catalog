import { type SkeletonProps } from "@mantine/core";
export type AppSkeletonProps = SkeletonProps & {
    testId?: string;
};
/** Placeholder block shown while content loads. */
export declare function AppSkeleton({ testId, ...props }: AppSkeletonProps): import("react").JSX.Element;
