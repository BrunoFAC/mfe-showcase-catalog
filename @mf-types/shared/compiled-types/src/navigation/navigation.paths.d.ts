export declare const ModuleBoundary: {
    readonly catalog: "/catalog";
    readonly orders: "/orders";
};
export type ModuleBoundaryValue = (typeof ModuleBoundary)[keyof typeof ModuleBoundary];
/** Absolute paths owned by the host, plus the remote boundaries. */
export declare const Paths: {
    readonly home: "/";
    readonly notFound: "/not-found";
    readonly screenError: "/screen-error";
    readonly selectRole: "/select-role";
    readonly catalog: "/catalog";
    readonly orders: "/orders";
};
/** Single source of truth: which remote owns each URL prefix. */
export declare const RemoteRegistry: {
    readonly "/catalog": {
        readonly name: "catalog";
    };
    readonly "/orders": {
        readonly name: "orders";
    };
};
export type RemoteBoundary = keyof typeof RemoteRegistry;
export type RemoteName = (typeof RemoteRegistry)[RemoteBoundary]["name"];
