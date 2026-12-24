import type { RequestHandler } from "msw";
import { type RemoteBoundary } from "../navigation";
import { type Role } from "../store";
import type { ScreensRecord } from "../types";
export type StandaloneRemoteOptions = {
    boundary: RemoteBoundary;
    handlers: RequestHandler[];
    role?: Role;
    routes: ScreensRecord;
};
/** Mounts a feature remote on its own page: fake session, MSW with shared + remote handlers, router. */
export declare const mountStandaloneRemote: ({ boundary, handlers, role, routes, }: StandaloneRemoteOptions) => Promise<void>;
