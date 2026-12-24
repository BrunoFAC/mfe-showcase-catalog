import type { LateralMenuConfig } from "../../types";
export type LateralMenuProps = {
    config: LateralMenuConfig;
    /** Called with the absolute URL of the clicked entry. */
    onNavigate: (url: string) => void;
    /** Current absolute pathname, used to highlight the active entry. */
    pathname: string;
};
