import { type ElementProps, type TextInputProps } from "@mantine/core";
import type { Ref } from "react";
export type AppInputProps = TextInputProps & ElementProps<"input", "size"> & {
    ref?: Ref<HTMLInputElement>;
    testId?: string;
};
/** Text field; Mantine sets aria-invalid and aria-describedby when `error` is present. */
export declare function AppInput({ testId, ...props }: AppInputProps): import("react").JSX.Element;
