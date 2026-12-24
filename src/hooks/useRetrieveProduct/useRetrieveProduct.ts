import type { RetrieveProductInputDto, RetrieveProductOutputDto } from "@apiClient";
import { CATALOG_OPERATIONS } from "@apiClient";
import { API_NAMESPACE } from "shared/constants";
import { toRpcPath, useFetchQuery } from "shared/fetch";
import { isForbiddenError, isNotFoundError } from "shared/helpers";
import type { ResponseMessage } from "shared/types";

export const RETRIEVE_PRODUCT_QUERY_KEY = "retrieveProduct";

/**
 * One product; no request until the product id exists. 404 and 403 are screen-handled (not-found
 * state, redirect home), so they never reach the global error toast.
 */
export const useRetrieveProduct = (data?: RetrieveProductInputDto) => {
	const hasProductId = Boolean(data?.productId);
	const requestData = hasProductId ? data : undefined;

	return useFetchQuery<
		RetrieveProductInputDto | undefined,
		ResponseMessage<RetrieveProductOutputDto>
	>({
		data: requestData,
		key: RETRIEVE_PRODUCT_QUERY_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: (error) => !isNotFoundError(error) && !isForbiddenError(error),
		options: { enabled: hasProductId },
		path: toRpcPath(CATALOG_OPERATIONS.retrieveProduct),
	});
};
