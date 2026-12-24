/** Envelope of every RPC request body. */
export type RequestMessage<T> = {
    data: T;
};
export type ResponseMetadata = {
    correlationId: string;
    errors?: {
        code: string;
        message: string;
    }[];
};
/** Envelope of every RPC response body. */
export type ResponseMessage<T> = {
    data?: T;
    metadata: ResponseMetadata;
};
export type Pagination = {
    pageNumber: number;
    pageSize: number;
    totalItems: number;
};
export type CategoryDto = {
    id: string;
    name: string;
};
export type ApplicationDataDto = {
    categories: CategoryDto[];
    orderStatuses: string[];
    roles: string[];
};
export type EmployeeRoleDto = {
    id: string;
    label: string;
};
export type EmployeeDataDto = {
    id: string;
    name: string;
    roles: EmployeeRoleDto[];
};
