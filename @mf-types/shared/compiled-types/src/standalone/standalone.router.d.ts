import { type RouteObject } from "react-router";
import { type RemoteBoundary } from "../navigation";
import type { ScreensRecord } from "../types";
/** Route objects of a standalone remote: its segments under the boundary; anything else → boundary. */
export declare const buildStandaloneRoutes: (boundary: RemoteBoundary, routes: ScreensRecord) => RouteObject[];
export declare const buildStandaloneRouter: (boundary: RemoteBoundary, routes: ScreensRecord) => import("react-router").DataRouter;
