import { type RemoteName } from "../navigation/navigation.paths";
export type RemoteState = {
    loaded: Record<RemoteName, boolean>;
};
type RemoteStore = RemoteState & {
    /** Tracks which remotes loaded, so navigation can block unloaded ones. */
    setLoaded: (name: RemoteName, value: boolean) => void;
};
export declare const initialRemoteState: RemoteState;
export declare const useRemoteStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<RemoteStore>, "setState" | "devtools"> & {
    setState(partial: RemoteStore | Partial<RemoteStore> | ((state: RemoteStore) => RemoteStore | Partial<RemoteStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: RemoteStore | ((state: RemoteStore) => RemoteStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: RemoteStore | Partial<RemoteStore> | ((state: import("immer").WritableNonArrayDraft<RemoteStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: RemoteStore | ((state: import("immer").WritableNonArrayDraft<RemoteStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
