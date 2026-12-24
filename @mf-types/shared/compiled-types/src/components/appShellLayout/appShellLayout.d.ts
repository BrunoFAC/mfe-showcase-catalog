import type { PropsWithChildren, ReactNode } from "react";
export type AppShellLayoutProps = PropsWithChildren<{
    header: ReactNode;
    navbar?: ReactNode;
}>;
/** Page shell: header, a navbar that collapses below `md` (§23) and the main area. */
export declare function AppShellLayout({ children, header, navbar }: AppShellLayoutProps): import("react").JSX.Element;
