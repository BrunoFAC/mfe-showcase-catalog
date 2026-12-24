import { type NamespaceResources } from "./i18n.constants";
/** Adds (or refreshes) an app's translations as its own namespace in the shared instance. */
export declare const registerNamespace: (namespace: string, resources: NamespaceResources) => void;
