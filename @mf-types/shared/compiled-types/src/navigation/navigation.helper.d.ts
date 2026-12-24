/** Returns false to cancel the navigation (e.g. unsaved changes that the user wants to keep). */
export type NavigationMiddleware = (destination: string) => boolean | Promise<boolean>;
export declare const NavigationHelper: {
    hasMiddleware: () => boolean;
    registerMiddleware: (id: string, middleware: NavigationMiddleware) => void;
    runMiddleware: (destination: string) => Promise<boolean>;
    unregisterMiddleware: (id: string) => void;
};
