import { type DateInputProps } from "@mantine/dates";
export type AppDateInputProps = DateInputProps & {
    testId?: string;
};
/** Date field (ISO date strings); announces errors like AppInput. */
export declare function AppDateInput({ testId, ...props }: AppDateInputProps): import("react").JSX.Element;
