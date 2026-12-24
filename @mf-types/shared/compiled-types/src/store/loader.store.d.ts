/** Loader id used by the host for requests with showLoading = true. */
export declare const GLOBAL_LOADER_ID = "global";
export type LoaderState = {
    pending: Record<string, number>;
};
type LoaderStore = LoaderState & {
    close: (id: string) => void;
    open: (id: string) => void;
};
export declare const initialLoaderState: LoaderState;
/** Counts open requests per loader id, so overlapping requests keep the loader visible. */
export declare const useLoaderStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<LoaderStore>, "setState" | "devtools"> & {
    setState(partial: LoaderStore | Partial<LoaderStore> | ((state: LoaderStore) => LoaderStore | Partial<LoaderStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: LoaderStore | ((state: LoaderStore) => LoaderStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: LoaderStore | Partial<LoaderStore> | ((state: import("immer").WritableNonArrayDraft<LoaderStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: LoaderStore | ((state: import("immer").WritableNonArrayDraft<LoaderStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
