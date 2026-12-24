import type { FetchRequestParts } from "./fetch.types";
export type ApiRequestContext = {
    language: string;
    token: string | null;
};
/** Adds the session token and the language metadata every RPC request carries (§15). */
export declare const prepareApiRequest: ({ body, headers }: FetchRequestParts, { language, token }: ApiRequestContext) => FetchRequestParts;
