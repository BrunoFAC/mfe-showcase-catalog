import { type RouterProviderProps } from "react-router";
export type StandaloneAppProps = Pick<RouterProviderProps, "router">;
/** Providers of a remote running on its own (§12.6): theme, toasts, i18n, the API namespace, the router. */
export declare function StandaloneApp({ router }: StandaloneAppProps): import("react").JSX.Element;
