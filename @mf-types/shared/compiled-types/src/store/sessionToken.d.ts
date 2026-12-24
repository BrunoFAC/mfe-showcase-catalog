import type { Role } from "./session.store";
/** What the mock API reads from a session token: who is calling and with which active role. */
export type SessionClaims = {
    employeeId: string;
    role: Role;
};
export declare const encodeSessionToken: ({ employeeId, role }: SessionClaims) => string;
/** Claims of an `Authorization` header value or a bare token; anything malformed yields none. */
export declare const decodeSessionToken: (value: string | null | undefined) => SessionClaims | undefined;
