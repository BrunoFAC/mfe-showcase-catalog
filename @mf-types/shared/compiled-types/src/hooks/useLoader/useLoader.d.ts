/** Opens and closes a named loader; open/close calls are counted, so they must be balanced. */
export declare const useLoader: (id: string) => {
    close: () => void;
    isOpen: boolean;
    open: () => void;
};
