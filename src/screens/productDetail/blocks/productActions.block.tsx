import { useTranslationCatalog } from "@hooks";
import { AppButton, AppGroup } from "shared/components";
import { IconArrowLeft, IconEdit, IconShoppingCart, IconTrash } from "shared/icons";

export type ProductActionsBlockProps = {
	canDelete: boolean;
	canEdit: boolean;
	hasProduct: boolean;
	isDeleting: boolean;
	onBack: () => void;
	onCreateOrder: () => void;
	onDelete: () => void;
	onEdit: () => void;
};

const resources = {
	back: "screens.productDetail.back",
	createOrder: "screens.productDetail.createOrder",
	delete: "screens.productDetail.delete",
	edit: "screens.productDetail.edit",
} as const;

const ICON_SIZE = 16;

/** Detail actions; actions the role cannot perform are hidden, not disabled (§12.5). */
export function ProductActionsBlock({
	canDelete,
	canEdit,
	hasProduct,
	isDeleting,
	onBack,
	onCreateOrder,
	onDelete,
	onEdit,
}: ProductActionsBlockProps) {
	const { t } = useTranslationCatalog();

	return (
		<AppGroup gap="sm">
			<AppButton
				leftSection={<IconArrowLeft size={ICON_SIZE} />}
				onClick={onBack}
				variant="default"
			>
				{t(resources.back)}
			</AppButton>
			{hasProduct && canEdit && (
				<>
					<AppButton
						leftSection={<IconShoppingCart size={ICON_SIZE} />}
						onClick={onCreateOrder}
						variant="light"
					>
						{t(resources.createOrder)}
					</AppButton>
					<AppButton leftSection={<IconEdit size={ICON_SIZE} />} onClick={onEdit}>
						{t(resources.edit)}
					</AppButton>
				</>
			)}
			{hasProduct && canDelete && (
				<AppButton
					color="red"
					leftSection={<IconTrash size={ICON_SIZE} />}
					loading={isDeleting}
					onClick={onDelete}
					variant="light"
				>
					{t(resources.delete)}
				</AppButton>
			)}
		</AppGroup>
	);
}
