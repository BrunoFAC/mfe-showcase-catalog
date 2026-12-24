import type { ErrorModalEntry } from "../../store";
export type GenericErrorModalProps = {
    entry: ErrorModalEntry;
    onClose: (id: string) => void;
};
/** Error dialog with a single close action. */
export declare function GenericErrorModal({ entry, onClose }: GenericErrorModalProps): import("react").JSX.Element;
