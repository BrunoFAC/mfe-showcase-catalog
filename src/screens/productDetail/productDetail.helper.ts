import { ORDERS_CREATE_PATH, PRODUCT_ID_PARAM } from "@constants";
import { useDeleteProduct, useRetrieveProduct, useTranslationCatalog } from "@hooks";
import { Paths, toProductId } from "@utils";
import { useSearchParams } from "react-router";
import { useHasRole, useModal, useRetrieveApplicationData } from "shared/hooks";
import { ModuleBoundary, useNavigation } from "shared/navigation";
import { ROLES } from "shared/stores";
import { toProductDetail } from "./productDetail.mapper";

const resources = {
	confirm: "screens.productDetail.deleteConfirm.confirm",
	message: "screens.productDetail.deleteConfirm.message",
	title: "screens.productDetail.deleteConfirm.title",
} as const;

/** Product detail (C2, C5): the product, role-based actions, delete with confirmation. */
export const useProductDetailHelper = () => {
	const [searchParams] = useSearchParams();
	const productId = toProductId(searchParams.get(PRODUCT_ID_PARAM));
	const productQuery = useRetrieveProduct({ productId });
	const appDataQuery = useRetrieveApplicationData();
	const deleteProduct = useDeleteProduct();
	const canEdit = useHasRole(ROLES.operator);
	const canDelete = useHasRole(ROLES.admin);
	const { confirm } = useModal();
	const { navigate } = useNavigation();
	const { t } = useTranslationCatalog();

	const categories = appDataQuery.data?.data?.categories ?? [];
	const product = productQuery.data?.data
		? toProductDetail(productQuery.data.data, categories)
		: undefined;

	const onDelete = async () => {
		if (!product || productId === undefined) return;
		const isConfirmed = await confirm({
			confirmLabel: t(resources.confirm),
			isDanger: true,
			message: t(resources.message, { name: product.name }),
			title: t(resources.title),
		});
		if (!isConfirmed) return;
		try {
			await deleteProduct.mutateAsync({ productId });
			await navigate(Paths.home);
		} catch {
			// The global error toast already explains the failure; stay on the detail.
			return;
		}
	};

	return {
		canDelete,
		canEdit,
		isDeleting: deleteProduct.isPending,
		isValidId: productId !== undefined,
		onBack: () => void navigate(Paths.home),
		onCreateOrder: () =>
			void navigate(
				`${ModuleBoundary.orders}/${ORDERS_CREATE_PATH}?${PRODUCT_ID_PARAM}=${productId}`,
			),
		onDelete: () => void onDelete(),
		onEdit: () => void navigate(`${Paths.productEdit}?${PRODUCT_ID_PARAM}=${productId}`),
		product,
		productQuery,
	};
};
