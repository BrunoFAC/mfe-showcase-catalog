import type { PropsWithChildren, ReactNode } from "react";
import type { DrawerSize } from "../../store";
export type GenericDrawerProps = PropsWithChildren<{
    footer?: ReactNode;
    onClose: () => void;
    opened: boolean;
    size?: DrawerSize;
    title: string;
}>;
/** Side panel with header, content and footer; focus is trapped and restored (S4). */
export declare function GenericDrawer({ children, footer, onClose, opened, size, title, }: GenericDrawerProps): import("react").JSX.Element;
