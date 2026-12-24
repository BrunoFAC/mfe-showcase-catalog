export declare const FEEDBACK_STATUS: {
    readonly error: "error";
    readonly info: "info";
    readonly success: "success";
    readonly warning: "warning";
};
export type FeedbackStatus = (typeof FEEDBACK_STATUS)[keyof typeof FEEDBACK_STATUS];
