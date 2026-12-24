import type { CreateProductInputDto, CreateProductOutputDto } from "@apiClient";
import { CATALOG_OPERATIONS } from "@apiClient";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef } from "react";
import { API_NAMESPACE, FEEDBACK_STATUS } from "shared/constants";
import { toRpcPath, useFetchMutation } from "shared/fetch";
import { useToast } from "shared/hooks";
import type { ResponseMessage } from "shared/types";
import { RETRIEVE_PRODUCT_QUERY_KEY } from "../useRetrieveProduct";
import { RETRIEVE_PRODUCTS_QUERY_KEY } from "../useRetrieveProducts";
import { useTranslationCatalog } from "../useTranslationCatalog";

export const CREATE_PRODUCT_KEY = "createProduct";

type CreateProductResponse = ResponseMessage<CreateProductOutputDto>;

const resources = { created: "toasts.productCreated" } as const;

/** Creates a product; caches its detail from the response and invalidates the list. */
export function useCreateProduct() {
	const queryClient = useQueryClient();
	const toast = useToast();
	const { t } = useTranslationCatalog();

	const mutation = useFetchMutation<CreateProductInputDto, CreateProductResponse>({
		key: CREATE_PRODUCT_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => true,
		path: toRpcPath(CATALOG_OPERATIONS.createProduct),
		showLoading: true,
	});

	const mutateAsyncRef = useRef(mutation.mutateAsync);
	mutateAsyncRef.current = mutation.mutateAsync;

	const mutateAsync = useCallback(
		async (input: CreateProductInputDto) => {
			const response = await mutateAsyncRef.current(input);
			if (response.data) {
				queryClient.setQueryData(
					[RETRIEVE_PRODUCT_QUERY_KEY, { productId: response.data.id }],
					response,
				);
			}
			void queryClient.invalidateQueries({ queryKey: [RETRIEVE_PRODUCTS_QUERY_KEY] });
			toast.show({ feedbackStatus: FEEDBACK_STATUS.success, title: t(resources.created) });
			return response;
		},
		[queryClient, t, toast],
	);

	return { ...mutation, mutateAsync };
}
