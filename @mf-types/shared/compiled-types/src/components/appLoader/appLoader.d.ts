import { type LoaderProps } from "@mantine/core";
export type AppLoaderProps = {
    size?: LoaderProps["size"];
    testId?: string;
};
/** Centered spinner announced as a status. */
export declare function AppLoader({ size, testId }: AppLoaderProps): import("react").JSX.Element;
