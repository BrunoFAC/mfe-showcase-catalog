import type { AppLanguage } from "../i18n";
import type { EmployeeDataDto } from "../types";
type LocalizedCategory = {
    id: string;
    name: Record<AppLanguage, string>;
};
export declare const CATEGORY_FIXTURES: LocalizedCategory[];
export declare const ORDER_STATUS_FIXTURES: string[];
export declare const ROLE_FIXTURES: string[];
export declare const EMPLOYEE_FIXTURE: EmployeeDataDto;
export {};
