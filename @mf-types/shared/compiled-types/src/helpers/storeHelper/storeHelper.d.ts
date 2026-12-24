import { type StateCreator } from "zustand";
type StoreOptions = {
    name: string;
};
/** Creates a Zustand store with immer and Redux DevTools (dev only), named "<App> | <Store>". */
export declare const createStore: <T extends object>(initializer: StateCreator<T, [["zustand/devtools", never], ["zustand/immer", never]]>, { name }: StoreOptions) => import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<T>, "setState" | "devtools"> & {
    setState(partial: T | Partial<T> | ((state: T) => T | Partial<T>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: T | ((state: T) => T), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: Exclude<T, (...args: any[]) => any> | Partial<Exclude<T, (...args: any[]) => any>> | ((state: import("immer").Draft<Exclude<T, (...args: any[]) => any>>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: Exclude<T, (...args: any[]) => any> | ((state: import("immer").Draft<Exclude<T, (...args: any[]) => any>>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export declare const StoreHelper: {
    createStore: <T extends object>(initializer: StateCreator<T, [["zustand/devtools", never], ["zustand/immer", never]]>, { name }: StoreOptions) => import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<T>, "setState" | "devtools"> & {
        setState(partial: T | Partial<T> | ((state: T) => T | Partial<T>), replace?: false | undefined, action?: (string | {
            [x: string]: unknown;
            [x: number]: unknown;
            [x: symbol]: unknown;
            type: string;
        }) | undefined): void;
        setState(state: T | ((state: T) => T), replace: true, action?: (string | {
            [x: string]: unknown;
            [x: number]: unknown;
            [x: symbol]: unknown;
            type: string;
        }) | undefined): void;
        devtools: {
            cleanup: () => void;
        };
    }, "setState"> & {
        setState(nextStateOrUpdater: Exclude<T, (...args: any[]) => any> | Partial<Exclude<T, (...args: any[]) => any>> | ((state: import("immer").Draft<Exclude<T, (...args: any[]) => any>>) => void), shouldReplace?: false, action?: (string | {
            [x: string]: unknown;
            [x: number]: unknown;
            [x: symbol]: unknown;
            type: string;
        }) | undefined): void;
        setState(nextStateOrUpdater: Exclude<T, (...args: any[]) => any> | ((state: import("immer").Draft<Exclude<T, (...args: any[]) => any>>) => void), shouldReplace: true, action?: (string | {
            [x: string]: unknown;
            [x: number]: unknown;
            [x: symbol]: unknown;
            type: string;
        }) | undefined): void;
    }>;
};
export {};
