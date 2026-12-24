export declare const MODAL_KIND: {
    readonly confirm: "confirm";
    readonly error: "error";
};
export type ConfirmModalOptions = {
    cancelLabel?: string;
    confirmLabel?: string;
    /** Destructive action: the confirm button is red. */
    isDanger?: boolean;
    message: string;
    title: string;
};
export type ErrorModalOptions = {
    closeLabel?: string;
    message: string;
    title: string;
};
export type ConfirmModalEntry = ConfirmModalOptions & {
    id: string;
    kind: typeof MODAL_KIND.confirm;
    /** Settles the promise returned by useModal().confirm. */
    resolve: (isConfirmed: boolean) => void;
};
export type ErrorModalEntry = ErrorModalOptions & {
    id: string;
    kind: typeof MODAL_KIND.error;
    /** Settles the promise returned by useModal().error. */
    resolve: () => void;
};
export type ModalEntry = ConfirmModalEntry | ErrorModalEntry;
export type ModalState = {
    modals: ModalEntry[];
};
type ModalStore = ModalState & {
    close: (id: string) => void;
    open: (entry: ModalEntry) => void;
};
export declare const initialModalState: ModalState;
/** Open modals, rendered by AppModals in the host. */
export declare const useModalStore: import("zustand").UseBoundStore<Omit<Omit<import("zustand").StoreApi<ModalStore>, "setState" | "devtools"> & {
    setState(partial: ModalStore | Partial<ModalStore> | ((state: ModalStore) => ModalStore | Partial<ModalStore>), replace?: false | undefined, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(state: ModalStore | ((state: ModalStore) => ModalStore), replace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    devtools: {
        cleanup: () => void;
    };
}, "setState"> & {
    setState(nextStateOrUpdater: ModalStore | Partial<ModalStore> | ((state: import("immer").WritableNonArrayDraft<ModalStore>) => void), shouldReplace?: false, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
    setState(nextStateOrUpdater: ModalStore | ((state: import("immer").WritableNonArrayDraft<ModalStore>) => void), shouldReplace: true, action?: (string | {
        [x: string]: unknown;
        [x: number]: unknown;
        [x: symbol]: unknown;
        type: string;
    }) | undefined): void;
}>;
export {};
