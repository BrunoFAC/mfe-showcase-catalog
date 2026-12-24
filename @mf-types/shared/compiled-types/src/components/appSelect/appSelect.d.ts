import { type ElementProps, type SelectProps } from "@mantine/core";
import type { Ref } from "react";
export type AppSelectProps = SelectProps & ElementProps<"input", "size" | "onChange" | "value" | "defaultValue"> & {
    ref?: Ref<HTMLInputElement>;
    testId?: string;
};
/** Single-choice select; announces errors like AppInput. */
export declare function AppSelect({ testId, ...props }: AppSelectProps): import("react").JSX.Element;
