import type { ConfirmModalEntry } from "../../store";
export type ConfirmModalProps = {
    entry: ConfirmModalEntry;
    onClose: (id: string) => void;
};
/** Confirmation dialog; resolves true on confirm, false on cancel or close. */
export declare function ConfirmModal({ entry, onClose }: ConfirmModalProps): import("react").JSX.Element;
