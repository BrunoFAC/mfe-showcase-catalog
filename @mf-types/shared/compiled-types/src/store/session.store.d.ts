import { type AppLanguage } from "../i18n";
export declare const ROLES: {
    readonly viewer: "viewer";
    readonly operator: "operator";
    readonly admin: "admin";
};
export type Role = (typeof ROLES)[keyof typeof ROLES];
export type SessionUser = {
    name: string;
};
export type SessionState = {
    activeRole: Role | null;
    /** Employee id of the session (owner of the orders it creates, §12.5). */
    employeeId: string | null;
    language: AppLanguage;
    roles: Role[];
    /** Fake mock token kept in memory only (§19, §29); carries the employee and the active role. */
    token: string | null;
    user: SessionUser | null;
};
export type SessionInput = Pick<SessionState, "activeRole" | "roles" | "token" | "user"> & Partial<Pick<SessionState, "employeeId">>;
type SessionStore = SessionState & {
    /** Switch role: keeps the employee, drops the active role (§19). */
    clearActiveRole: () => void;
    clearSession: () => void;
    /** Selects the active role and re-issues the token for it. */
    setActiveRole: (role: Role) => void;
    setLanguage: (language: AppLanguage) => void;
    setSession: (session: SessionInput) => void;
};
export declare const initialSessionState: SessionState;
export declare const useSessionStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<SessionStore>, "setState" | "devtools"> & {
    setState(partial: SessionStore | Partial<SessionStore> | ((state: SessionStore) => SessionStore | Partial<SessionStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: SessionStore | ((state: SessionStore) => SessionStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: SessionStore | Partial<SessionStore> | ((state: import("immer").WritableNonArrayDraft<SessionStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: SessionStore | ((state: import("immer").WritableNonArrayDraft<SessionStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
