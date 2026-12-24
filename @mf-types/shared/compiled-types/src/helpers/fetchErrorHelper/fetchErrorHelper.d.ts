import type { FetchError } from "../../fetch";
export type ErrorDetails = {
    code?: string;
    correlationId?: string;
    message?: string;
};
/** Minimal translate signature, so any i18next `t` (or a test double) can be passed. */
export type Translate = (key: string, options?: Record<string, string>) => string;
/** Reads the service error envelope; anything malformed yields no details. */
export declare const getErrorDetails: (body: unknown) => ErrorDetails;
/** 401s are handled by the session layer, so they never show the generic toast. */
export declare const shouldShowErrorToast: (error: FetchError) => boolean;
/** 404: the resource does not exist or is not the user's; screens show the not-found state, no toast. */
export declare const isNotFoundError: (error: unknown) => boolean;
/** 403: the role may not do this; screens redirect home, no toast. */
export declare const isForbiddenError: (error: unknown) => boolean;
/** Toast content: the service message as title, error code and correlation id as description. */
export declare const getErrorToastContent: (body: unknown, t: Translate) => {
    message: string | undefined;
    title: string;
};
