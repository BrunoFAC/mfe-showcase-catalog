import { ProductFormBlock } from "@blocks";
import { useTranslationCatalog } from "@hooks";
import {
	AppCard,
	AppCardSkeleton,
	AppPageLayout,
	QueryState,
	ResourceGuard,
} from "shared/components";
import { useProductEditHelper } from "./productEdit.helper";

const resources = {
	notFound: "screens.productDetail.notFound",
	title: "screens.productEdit.title",
} as const;

/** Edit product (C4); the route guard admits operators and above (§12.5); 404 for a bad id. */
export function ProductEditScreen() {
	const { t } = useTranslationCatalog();
	const helper = useProductEditHelper();

	return (
		<ResourceGuard error={helper.productQuery.error} isValidId={helper.isValidId}>
			<AppPageLayout title={t(resources.title)}>
				<QueryState
					emptyTitle={t(resources.notFound)}
					isEmpty={!helper.defaultValues}
					query={helper.productQuery}
					skeleton={<AppCardSkeleton />}
				>
					{helper.defaultValues && (
						<AppCard>
							<ProductFormBlock
								categories={helper.categoryOptions}
								defaultValues={helper.defaultValues}
								isSubmitting={helper.isSubmitting}
								key={helper.productId}
								onCancel={helper.onCancel}
								onSubmit={helper.onSubmit}
							/>
						</AppCard>
					)}
				</QueryState>
			</AppPageLayout>
		</ResourceGuard>
	);
}
