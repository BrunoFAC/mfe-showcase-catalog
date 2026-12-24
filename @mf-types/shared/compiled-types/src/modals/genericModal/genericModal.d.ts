import type { PropsWithChildren, ReactNode } from "react";
export type GenericModalProps = PropsWithChildren<{
    footer?: ReactNode;
    onClose: () => void;
    opened: boolean;
    title: string;
}>;
/** Base dialog: title, content and footer actions; Mantine traps and restores the focus (S4). */
export declare function GenericModal({ children, footer, onClose, opened, title }: GenericModalProps): import("react").JSX.Element;
