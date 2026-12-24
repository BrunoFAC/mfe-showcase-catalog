import { ProductStatusTag } from "@components";
import { useTranslationCatalog } from "@hooks";
import { AppButton, AppTable, type AppTableColumn } from "shared/components";
import { PRODUCT_LIST_COLUMN_IDS, type ProductRow } from "../productList.types";

export type ProductTableBlockProps = {
	onOpenProduct: (productId: number) => void;
	rows: ProductRow[];
};

const resources = {
	actions: "products.fields.actions",
	caption: "screens.productList.caption",
	category: "products.fields.category",
	name: "products.fields.name",
	open: "products.actions.open",
	openNamed: "products.actions.openNamed",
	price: "products.fields.price",
	status: "products.fields.status",
	stock: "products.fields.stock",
} as const;

/** Products table; each row opens its detail. */
export function ProductTableBlock({ onOpenProduct, rows }: ProductTableBlockProps) {
	const { t } = useTranslationCatalog();

	const columns: AppTableColumn<ProductRow>[] = [
		{ header: t(resources.name), id: PRODUCT_LIST_COLUMN_IDS.name, render: (row) => row.name },
		{
			header: t(resources.category),
			id: PRODUCT_LIST_COLUMN_IDS.category,
			render: (row) => row.categoryName,
		},
		{ header: t(resources.price), id: PRODUCT_LIST_COLUMN_IDS.price, render: (row) => row.price },
		{ header: t(resources.stock), id: PRODUCT_LIST_COLUMN_IDS.stock, render: (row) => row.stock },
		{
			header: t(resources.status),
			id: PRODUCT_LIST_COLUMN_IDS.status,
			render: (row) => <ProductStatusTag status={row.status} />,
		},
		{
			header: t(resources.actions),
			id: PRODUCT_LIST_COLUMN_IDS.actions,
			render: (row) => (
				<AppButton
					aria-label={t(resources.openNamed, { name: row.name })}
					onClick={() => onOpenProduct(row.id)}
					size="xs"
					variant="light"
				>
					{t(resources.open)}
				</AppButton>
			),
		},
	];

	return (
		<AppTable
			caption={t(resources.caption)}
			columns={columns}
			getRowKey={(row) => row.id}
			rows={rows}
		/>
	);
}
