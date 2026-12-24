import type { LateralMenuItem } from "../../types";
export type LateralMenuItemsProps = {
    items: LateralMenuItem[];
    onNavigate: (url: string) => void;
    pathname: string;
};
/** Items of one menu section; entries are real links (href) handled by client navigation. */
export declare function LateralMenuItems({ items, onNavigate, pathname }: LateralMenuItemsProps): import("react").JSX.Element;
