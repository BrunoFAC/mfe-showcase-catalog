import { type ProductForm, toProductForm } from "@blocks";
import { PRODUCT_ID_PARAM } from "@constants";
import { useRetrieveProduct, useUpdateProduct } from "@hooks";
import { Paths, toCategoryOptions, toProductId } from "@utils";
import { useSearchParams } from "react-router";
import { useRetrieveApplicationData } from "shared/hooks";
import { useNavigation } from "shared/navigation";

/** Edit product (C4): prefilled form, save updates the cache from the response, then the detail. */
export const useProductEditHelper = () => {
	const [searchParams] = useSearchParams();
	const productId = toProductId(searchParams.get(PRODUCT_ID_PARAM));
	const productQuery = useRetrieveProduct({ productId });
	const updateProduct = useUpdateProduct();
	const appDataQuery = useRetrieveApplicationData();
	const { navigate } = useNavigation();

	const product = productQuery.data?.data;
	const detailPath = productId
		? `${Paths.productDetail}?${PRODUCT_ID_PARAM}=${productId}`
		: Paths.home;

	const onSubmit = async (values: ProductForm) => {
		if (productId === undefined) return;
		await updateProduct.mutateAsync({ ...values, productId });
		await navigate(detailPath);
	};

	return {
		categoryOptions: toCategoryOptions(appDataQuery.data?.data?.categories ?? []),
		defaultValues: product ? toProductForm(product) : undefined,
		isSubmitting: updateProduct.isPending,
		isValidId: productId !== undefined,
		onCancel: () => void navigate(detailPath),
		onSubmit,
		productId,
		productQuery,
	};
};
