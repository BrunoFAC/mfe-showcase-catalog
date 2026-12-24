import type { ReactNode } from "react";
import type { FeedbackStatus } from "../../constants";
export type ToastOptions = {
    /** Milliseconds, or false for a persistent toast. */
    autoClose?: number | false;
    feedbackStatus: FeedbackStatus;
    id?: string;
    message?: ReactNode;
    title: string;
};
/** Toasts of the page (rendered by the host's Notifications mount). The returned object is stable. */
export declare const useToast: () => {
    readonly hide: (id: string) => string;
    readonly show: ({ autoClose, feedbackStatus, id, message, title }: ToastOptions) => string;
};
