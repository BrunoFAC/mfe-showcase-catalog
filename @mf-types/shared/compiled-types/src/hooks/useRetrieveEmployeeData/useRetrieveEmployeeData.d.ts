import type { EmployeeDataDto, ResponseMessage } from "../../types";
export declare const RETRIEVE_EMPLOYEE_DATA_QUERY_KEY = "retrieveEmployeeData";
/** The signed-in employee (name and roles); fetched once per session, errors handled by the session gate. */
export declare const useRetrieveEmployeeData: () => import("@tanstack/react-query").UseQueryResult<ResponseMessage<EmployeeDataDto>, import("../../fetch").FetchError>;
