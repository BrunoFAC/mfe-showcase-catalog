import type { Role } from "../../store";
export declare const isRole: (value: unknown) => value is Role;
/** Every role, lowest privilege first. */
export declare const ROLES_BY_RANK: Role[];
/** True when the role is at least `minimum` (no role → false). */
export declare const hasRoleAtLeast: (role: Role | null | undefined, minimum: Role) => boolean;
