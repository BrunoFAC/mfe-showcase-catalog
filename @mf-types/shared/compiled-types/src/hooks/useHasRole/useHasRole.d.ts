import { type Role } from "../../store";
/** True when the active role is at least `minimum`; actions the user cannot perform are hidden (§12.5). */
export declare const useHasRole: (minimum: Role) => boolean;
