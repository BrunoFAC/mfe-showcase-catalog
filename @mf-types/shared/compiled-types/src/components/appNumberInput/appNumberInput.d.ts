import { type ElementProps, type NumberInputProps } from "@mantine/core";
import type { Ref } from "react";
export type AppNumberInputProps = NumberInputProps & ElementProps<"input", "size" | "type" | "onChange" | "value" | "defaultValue"> & {
    ref?: Ref<HTMLInputElement>;
    testId?: string;
};
/** Numeric field; announces errors like AppInput. */
export declare function AppNumberInput({ testId, ...props }: AppNumberInputProps): import("react").JSX.Element;
