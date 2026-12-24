import type { ProductForm } from "@blocks";
import { PRODUCT_ID_PARAM } from "@constants";
import { useCreateProduct } from "@hooks";
import { Paths, toCategoryOptions } from "@utils";
import { useRetrieveApplicationData } from "shared/hooks";
import { useNavigation } from "shared/navigation";

/** Create product (C3): saves, then opens the detail of the new product. */
export const useProductCreateHelper = () => {
	const createProduct = useCreateProduct();
	const appDataQuery = useRetrieveApplicationData();
	const { navigate } = useNavigation();

	const onSubmit = async (values: ProductForm) => {
		const response = await createProduct.mutateAsync(values);
		const productId = response.data?.id;
		await navigate(
			productId ? `${Paths.productDetail}?${PRODUCT_ID_PARAM}=${productId}` : Paths.home,
		);
	};

	return {
		categoryOptions: toCategoryOptions(appDataQuery.data?.data?.categories ?? []),
		isSubmitting: createProduct.isPending,
		onCancel: () => void navigate(Paths.home),
		onSubmit,
	};
};
