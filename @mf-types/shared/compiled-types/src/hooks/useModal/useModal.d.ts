import { type ConfirmModalOptions, type ErrorModalOptions } from "../../store";
/**
 * Opens modals from anywhere. confirm resolves true (confirmed) or false (cancelled or closed);
 * error resolves once the user closes it.
 */
export declare const useModal: () => {
    confirm: (options: ConfirmModalOptions) => Promise<boolean>;
    error: (options: ErrorModalOptions) => Promise<void>;
};
