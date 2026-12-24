import type { DeleteProductInputDto, DeleteProductOutputDto } from "@apiClient";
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

export const DELETE_PRODUCT_KEY = "deleteProduct";

type DeleteProductResponse = ResponseMessage<DeleteProductOutputDto>;

const resources = { deleted: "toasts.productDeleted" } as const;

/** Deletes a product; drops its cached detail and invalidates the list. */
export function useDeleteProduct() {
	const queryClient = useQueryClient();
	const toast = useToast();
	const { t } = useTranslationCatalog();

	const mutation = useFetchMutation<DeleteProductInputDto, DeleteProductResponse>({
		key: DELETE_PRODUCT_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => true,
		path: toRpcPath(CATALOG_OPERATIONS.deleteProduct),
		showLoading: true,
	});

	const mutateAsyncRef = useRef(mutation.mutateAsync);
	mutateAsyncRef.current = mutation.mutateAsync;

	const mutateAsync = useCallback(
		async (input: DeleteProductInputDto) => {
			const response = await mutateAsyncRef.current(input);
			queryClient.removeQueries({
				queryKey: [RETRIEVE_PRODUCT_QUERY_KEY, { productId: input.productId }],
			});
			void queryClient.invalidateQueries({ queryKey: [RETRIEVE_PRODUCTS_QUERY_KEY] });
			toast.show({ feedbackStatus: FEEDBACK_STATUS.success, title: t(resources.deleted) });
			return response;
		},
		[queryClient, t, toast],
	);

	return { ...mutation, mutateAsync };
}
