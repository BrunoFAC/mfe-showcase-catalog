import type { RequestHandler } from "msw";
import { type SetupWorker } from "msw/browser";
type WorkerStartOptions = Parameters<SetupWorker["start"]>[0];
export type MockWorker = {
    /** Starts the worker (idempotent); resolves once requests are intercepted. */
    start: () => Promise<void>;
    /** Adds handlers at runtime (the host adds the remotes' handlers once they load). */
    use: (handlers: RequestHandler[]) => void;
};
export type MockWorkerOptions = {
    /** Path the app is served under ("/…/"): the worker script lives there and controls that scope. */
    basePath?: string;
};
/** Options of worker.start(): the worker script and its scope live under the app's base path. */
export declare const toWorkerStartOptions: (basePath?: string) => WorkerStartOptions;
/**
 * MSW browser worker over `initialHandlers`, created on first use: setupWorker throws outside a
 * browser, so importing this module stays safe in tests.
 */
export declare const createMockWorker: (initialHandlers: RequestHandler[], { basePath }?: MockWorkerOptions) => MockWorker;
export {};
