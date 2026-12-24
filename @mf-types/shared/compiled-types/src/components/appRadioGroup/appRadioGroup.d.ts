import { type RadioGroupProps } from "@mantine/core";
export type AppRadioOption = {
    description?: string;
    label: string;
    value: string;
};
export type AppRadioGroupProps = Omit<RadioGroupProps, "children"> & {
    options: AppRadioOption[];
    testId?: string;
};
/** Labelled radio list; the group label and error are announced by Mantine. */
export declare function AppRadioGroup({ options, testId, ...props }: AppRadioGroupProps): import("react").JSX.Element;
