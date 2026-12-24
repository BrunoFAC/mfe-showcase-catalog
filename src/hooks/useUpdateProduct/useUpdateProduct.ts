import type {
	ProductDto,
	RetrieveProductsOutputDto,
	UpdateProductInputDto,
	UpdateProductOutputDto,
} from "@apiClient";
import { CATALOG_OPERATIONS } from "@apiClient";
import { useQueryClient } from "@tanstack/react-query";
import { useCallback, useRef } from "react";
import { API_NAMESPACE, FEEDBACK_STATUS } from "shared/constants";
import { applyOptimisticUpdate, toRpcPath, useFetchMutation } from "shared/fetch";
import { useToast } from "shared/hooks";
import type { ResponseMessage } from "shared/types";
import { RETRIEVE_PRODUCT_QUERY_KEY } from "../useRetrieveProduct";
import { RETRIEVE_PRODUCTS_QUERY_KEY } from "../useRetrieveProducts";
import { useTranslationCatalog } from "../useTranslationCatalog";

export const UPDATE_PRODUCT_KEY = "updateProduct";

type UpdateProductResponse = ResponseMessage<UpdateProductOutputDto>;
type ProductsResponse = ResponseMessage<RetrieveProductsOutputDto>;

const resources = { saved: "toasts.productSaved" } as const;

/**
 * Saves a product optimistically: the detail and any cached list page show the edited fields while the
 * request runs, and roll back if it fails. Once it settles, the detail takes the response and both are
 * invalidated. The success toast waits for the response.
 */
export function useUpdateProduct() {
	const queryClient = useQueryClient();
	const toast = useToast();
	const { t } = useTranslationCatalog();

	const mutation = useFetchMutation<UpdateProductInputDto, UpdateProductResponse>({
		key: UPDATE_PRODUCT_KEY,
		method: "POST",
		namespace: API_NAMESPACE,
		onError: () => true,
		path: toRpcPath(CATALOG_OPERATIONS.updateProduct),
		showLoading: true,
	});

	const mutateAsyncRef = useRef(mutation.mutateAsync);
	mutateAsyncRef.current = mutation.mutateAsync;

	const mutateAsync = useCallback(
		async (input: UpdateProductInputDto) => {
			const { productId, ...fields } = input;
			const detailKey = [RETRIEVE_PRODUCT_QUERY_KEY, { productId }];
			const listKey = [RETRIEVE_PRODUCTS_QUERY_KEY];
			const withEdits = (product: ProductDto): ProductDto =>
				product.id === productId ? { ...product, ...fields } : product;

			const rollbacks = await Promise.all([
				applyOptimisticUpdate<UpdateProductResponse>(queryClient, detailKey, (current) =>
					current.data ? { ...current, data: withEdits(current.data) } : current,
				),
				applyOptimisticUpdate<ProductsResponse>(queryClient, listKey, (current) =>
					current.data
						? { ...current, data: { ...current.data, items: current.data.items.map(withEdits) } }
						: current,
				),
			]);

			try {
				const response = await mutateAsyncRef.current(input);
				queryClient.setQueryData(detailKey, response);
				toast.show({ feedbackStatus: FEEDBACK_STATUS.success, title: t(resources.saved) });
				return response;
			} catch (error) {
				for (const rollback of rollbacks) rollback();
				throw error;
			} finally {
				void queryClient.invalidateQueries({ queryKey: detailKey });
				void queryClient.invalidateQueries({ queryKey: listKey });
			}
		},
		[queryClient, t, toast],
	);

	return { ...mutation, mutateAsync };
}
