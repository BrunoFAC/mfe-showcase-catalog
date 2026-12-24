import type { FederatedMenuBuilder } from "../types";
export type LateralMenuState = {
    menuBuilders: FederatedMenuBuilder[];
};
type LateralMenuStore = LateralMenuState & {
    reset: () => void;
    /** Builders exposed by the loaded remotes, in registration order. */
    setMenuBuilders: (menuBuilders: FederatedMenuBuilder[]) => void;
};
export declare const initialLateralMenuState: LateralMenuState;
export declare const useLateralMenuStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<LateralMenuStore>, "setState" | "devtools"> & {
    setState(partial: LateralMenuStore | Partial<LateralMenuStore> | ((state: LateralMenuStore) => LateralMenuStore | Partial<LateralMenuStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: LateralMenuStore | ((state: LateralMenuStore) => LateralMenuStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: LateralMenuStore | Partial<LateralMenuStore> | ((state: import("immer").WritableNonArrayDraft<LateralMenuStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: LateralMenuStore | ((state: import("immer").WritableNonArrayDraft<LateralMenuStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
