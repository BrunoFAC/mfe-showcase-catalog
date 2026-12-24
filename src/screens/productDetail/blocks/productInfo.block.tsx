import { ProductStatusTag } from "@components";
import { useTranslationCatalog } from "@hooks";
import { AppCard, AppGroup, AppSimpleGrid, AppStack, AppText, AppTitle } from "shared/components";
import type { ProductDetail } from "../productDetail.types";

export type ProductInfoBlockProps = { product: ProductDetail };

const resources = {
	category: "products.fields.category",
	price: "products.fields.price",
	stock: "products.fields.stock",
	updatedAt: "products.fields.updatedAt",
} as const;

/** Product fields and status. */
export function ProductInfoBlock({ product }: ProductInfoBlockProps) {
	const { t } = useTranslationCatalog();
	const fields = [
		{ label: t(resources.category), value: product.categoryName },
		{ label: t(resources.price), value: product.price },
		{ label: t(resources.stock), value: product.stock },
		{ label: t(resources.updatedAt), value: product.updatedAt },
	];

	return (
		<AppCard>
			<AppStack gap="md">
				<AppGroup justify="space-between">
					<AppTitle order={2} size="h3">
						{product.name}
					</AppTitle>
					<ProductStatusTag status={product.status} />
				</AppGroup>
				<AppSimpleGrid cols={{ base: 1, sm: 2 }}>
					{fields.map((field) => (
						<div key={field.label}>
							<AppText c="dimmed" size="sm">
								{field.label}
							</AppText>
							<AppText fw={500}>{field.value}</AppText>
						</div>
					))}
				</AppSimpleGrid>
			</AppStack>
		</AppCard>
	);
}
