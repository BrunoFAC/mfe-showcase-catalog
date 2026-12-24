import { useTranslationCatalog } from "@hooks";
import {
	AppButton,
	AppPageLayout,
	AppPagination,
	AppTableSkeleton,
	QueryState,
} from "shared/components";
import { IconPlus } from "shared/icons";
import { ProductFiltersBlock, ProductTableBlock } from "./blocks";
import { useProductListHelper } from "./productList.helper";
import { PRODUCT_LIST_COLUMN_IDS } from "./productList.types";

const resources = {
	create: "screens.productList.create",
	empty: "screens.productList.empty",
	title: "screens.productList.title",
} as const;

const SINGLE_PAGE = 1;
const ICON_SIZE = 16;
const COLUMN_COUNT = Object.keys(PRODUCT_LIST_COLUMN_IDS).length;

/** Product list (C1): filters, table and pagination; create action for operator+. */
export function ProductListScreen() {
	const { t } = useTranslationCatalog();
	const helper = useProductListHelper();

	return (
		<AppPageLayout
			actions={
				helper.canCreate && (
					<AppButton leftSection={<IconPlus size={ICON_SIZE} />} onClick={helper.onCreate}>
						{t(resources.create)}
					</AppButton>
				)
			}
			title={t(resources.title)}
		>
			<ProductFiltersBlock
				categoryOptions={helper.categoryOptions}
				model={helper.filtersModel}
				onClear={helper.onClearFilters}
				onSubmit={helper.onSubmitFilters}
			/>
			<QueryState
				emptyTitle={t(resources.empty)}
				isEmpty={helper.rows.length === 0}
				query={helper.productsQuery}
				skeleton={<AppTableSkeleton columnCount={COLUMN_COUNT} />}
			>
				<ProductTableBlock onOpenProduct={helper.onOpenProduct} rows={helper.rows} />
				{helper.totalPages > SINGLE_PAGE && (
					<AppPagination
						onChange={helper.onPageChange}
						total={helper.totalPages}
						value={helper.pageNumber}
					/>
				)}
			</QueryState>
		</AppPageLayout>
	);
}
