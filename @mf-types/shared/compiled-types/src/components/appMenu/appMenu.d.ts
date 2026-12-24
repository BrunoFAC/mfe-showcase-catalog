import { type ReactNode } from "react";
export type AppMenuItem = {
    id: string;
    isSelected?: boolean;
    label: string;
    onClick: () => void;
};
export type AppMenuSection = {
    id: string;
    items: AppMenuItem[];
    label?: string;
};
export type AppMenuProps = {
    sections: AppMenuSection[];
    trigger: ReactNode;
};
/** Dropdown menu opened by a button; selected items show a check and aria-current. */
export declare function AppMenu({ sections, trigger }: AppMenuProps): import("react").JSX.Element;
