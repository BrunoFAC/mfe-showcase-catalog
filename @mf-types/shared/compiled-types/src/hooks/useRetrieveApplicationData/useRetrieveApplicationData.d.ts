import type { ApplicationDataDto, ResponseMessage } from "../../types";
export declare const RETRIEVE_APPLICATION_DATA_QUERY_KEY = "retrieveApplicationData";
/** Reference data of the platform: categories, order statuses and roles. */
export declare const useRetrieveApplicationData: () => import("@tanstack/react-query").UseQueryResult<ResponseMessage<ApplicationDataDto>, import("../../fetch").FetchError>;
