import type { PropsWithChildren, ReactNode } from "react";
export type AppPageLayoutProps = PropsWithChildren<{
    actions?: ReactNode;
    title: string;
}>;
/** Screen frame: page heading, optional actions and the content below. */
export declare function AppPageLayout({ actions, children, title }: AppPageLayoutProps): import("react").JSX.Element;
