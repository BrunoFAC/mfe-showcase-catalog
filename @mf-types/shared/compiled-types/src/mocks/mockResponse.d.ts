import { HttpResponse } from "msw";
import { z } from "zod";
import { type SessionClaims } from "../store";
/** Simulated latency of the mock API; none under Vitest. */
export declare const MOCK_DELAY_MS: number;
/** Page query parameter that forces a 500 on one operation: ?mockError=<Operation>. */
export declare const MOCK_ERROR_PARAM = "mockError";
/** Request header that carries the session token. */
export declare const AUTHORIZATION_HEADER = "Authorization";
export type MockErrorEntry = {
    code: string;
    message: string;
};
/**
 * Parsed RPC body, the request URL (base for service-to-service calls between mock APIs), the raw
 * Authorization header (forwarded on those calls) and the session it decodes to.
 */
export type RpcRequest = {
    authorization?: string;
    data: unknown;
    languageCode?: string;
    session?: SessionClaims;
    url: string;
};
/** Successful RPC envelope with a fresh correlation id. */
export declare const mockResponse: <T>(data: T, status?: number) => HttpResponse<import("msw").JsonBodyType>;
/** Error RPC envelope with a fresh correlation id. */
export declare const mockError: (status: number, errors?: MockErrorEntry[]) => HttpResponse<import("msw").JsonBodyType>;
/** 400 with the zod issues of an invalid input. */
export declare const mockValidationError: (error: z.ZodError) => HttpResponse<import("msw").JsonBodyType>;
/** MSW handler for an RPC operation (POST to its toRpcPath) with latency and the ?mockError switch. */
export declare const rpcHandler: (operation: string, resolve: (request: RpcRequest) => Response | Promise<Response>) => import("msw").HttpHandler;
