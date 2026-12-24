import type { PropsWithChildren } from "react";
import type { Role } from "../../store";
export type PermissionGateProps = PropsWithChildren<{
    minimum: Role;
}>;
/** Renders its children only for `minimum` and higher roles; otherwise a "no permission" state. */
export declare function PermissionGate({ children, minimum }: PermissionGateProps): string | number | bigint | boolean | Iterable<import("react").ReactNode> | Promise<string | number | bigint | boolean | import("react").ReactPortal | import("react").ReactElement<unknown, string | import("react").JSXElementConstructor<any>> | Iterable<import("react").ReactNode> | null | undefined> | import("react").JSX.Element | null | undefined;
