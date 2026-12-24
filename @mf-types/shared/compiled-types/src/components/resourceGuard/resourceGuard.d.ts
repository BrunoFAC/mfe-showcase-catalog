import type { PropsWithChildren } from "react";
export type ResourceGuardProps = PropsWithChildren<{
    /** Error of the screen's detail query. */
    error: unknown;
    /** False when the id in the URL is missing or not a positive integer (no request was sent). */
    isValidId: boolean;
}>;
/**
 * Detail-screen guard (§12.5): an invalid id or a 404 renders the not-found state; a 403 redirects
 * home. Anything else renders the screen, which handles loading and other errors itself.
 */
export declare function ResourceGuard({ children, error, isValidId }: ResourceGuardProps): string | number | bigint | boolean | Iterable<import("react").ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<import("react").ReactNode> | null | undefined> | import("react").JSX.Element | null | undefined;
