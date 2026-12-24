import type { RetrieveProductsInputDto, RetrieveProductsOutputDto } from "@apiClient";
import { CATALOG_OPERATIONS } from "@apiClient";
import { keepPreviousData } from "@tanstack/react-query";
import { API_NAMESPACE } from "shared/constants";
import { toRpcPath, useFetchQuery } from "shared/fetch";
import type { ResponseMessage } from "shared/types";

export const RETRIEVE_PRODUCTS_QUERY_KEY = "retrieveProducts";

/** Paginated, filtered product list; keeps the previous page on screen while the next one loads. */
export const useRetrieveProducts = (data: RetrieveProductsInputDto) =>
	useFetchQuery<RetrieveProductsInputDto, ResponseMessage<RetrieveProductsOutputDto>>({
		data,
		key: RETRIEVE_PRODUCTS_QUERY_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => true,
		options: { placeholderData: keepPreviousData },
		path: toRpcPath(CATALOG_OPERATIONS.retrieveProducts),
	});
