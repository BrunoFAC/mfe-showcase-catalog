import type { Role, SessionClaims } from "../store";
import { type RpcRequest } from "./mockResponse";
/**
 * Server-side role check of the mock API (§29): 401 without a valid session token, 403 when the
 * token's role is below `minRole`; otherwise resolves with the caller's session.
 */
export declare const requireRole: (request: RpcRequest, minRole: Role, resolve: (session: SessionClaims) => Response | Promise<Response>) => Response | Promise<Response>;
