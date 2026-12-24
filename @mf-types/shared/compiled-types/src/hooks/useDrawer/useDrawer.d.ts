/** Opens and closes the page drawer from anywhere. The returned object is stable. */
export declare const useDrawer: () => {
    close: () => void;
    open: (drawer: import("../../store").DrawerOptions) => void;
};
