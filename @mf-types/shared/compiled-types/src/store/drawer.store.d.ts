import type { ReactNode } from "react";
export type DrawerSize = "sm" | "md" | "lg";
/**
 * The drawer keeps render functions, not React elements: Immer freezes stored state deeply, and
 * frozen elements would break React's own bookkeeping.
 */
export type DrawerOptions = {
    renderContent: () => ReactNode;
    renderFooter?: () => ReactNode;
    size?: DrawerSize;
    title: string;
};
export type DrawerState = {
    drawer: DrawerOptions | null;
};
type DrawerStore = DrawerState & {
    close: () => void;
    open: (drawer: DrawerOptions) => void;
};
export declare const initialDrawerState: DrawerState;
/** The open drawer (one at a time), rendered by AppDrawers in the host. */
export declare const useDrawerStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<DrawerStore>, "setState" | "devtools"> & {
    setState(partial: DrawerStore | Partial<DrawerStore> | ((state: DrawerStore) => DrawerStore | Partial<DrawerStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: DrawerStore | ((state: DrawerStore) => DrawerStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: DrawerStore | Partial<DrawerStore> | ((state: import("immer").WritableNonArrayDraft<DrawerStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: DrawerStore | ((state: import("immer").WritableNonArrayDraft<DrawerStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
