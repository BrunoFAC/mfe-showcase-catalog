import { useTranslationCatalog } from "@hooks";
import { AppCardSkeleton, AppPageLayout, QueryState, ResourceGuard } from "shared/components";
import { ProductActionsBlock, ProductInfoBlock } from "./blocks";
import { useProductDetailHelper } from "./productDetail.helper";

const resources = {
	notFound: "screens.productDetail.notFound",
	title: "screens.productDetail.title",
} as const;

/** Product detail (C2): fields, status and the actions allowed for the role; 404 for a bad id. */
export function ProductDetailScreen() {
	const { t } = useTranslationCatalog();
	const helper = useProductDetailHelper();

	return (
		<ResourceGuard error={helper.productQuery.error} isValidId={helper.isValidId}>
			<AppPageLayout
				actions={
					<ProductActionsBlock
						canDelete={helper.canDelete}
						canEdit={helper.canEdit}
						hasProduct={helper.product !== undefined}
						isDeleting={helper.isDeleting}
						onBack={helper.onBack}
						onCreateOrder={helper.onCreateOrder}
						onDelete={helper.onDelete}
						onEdit={helper.onEdit}
					/>
				}
				title={t(resources.title)}
			>
				<QueryState
					emptyTitle={t(resources.notFound)}
					isEmpty={!helper.product}
					query={helper.productQuery}
					skeleton={<AppCardSkeleton />}
				>
					{helper.product && <ProductInfoBlock product={helper.product} />}
				</QueryState>
			</AppPageLayout>
		</ResourceGuard>
	);
}
