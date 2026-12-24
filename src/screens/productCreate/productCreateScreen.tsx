import { ProductFormBlock } from "@blocks";
import { useTranslationCatalog } from "@hooks";
import { AppCard, AppPageLayout, PermissionGate } from "shared/components";
import { ROLES } from "shared/stores";
import { useProductCreateHelper } from "./productCreate.helper";

const resources = { title: "screens.productCreate.title" } as const;

/** Create product (C3), operator+ only. */
export function ProductCreateScreen() {
	const { t } = useTranslationCatalog();
	const { categoryOptions, isSubmitting, onCancel, onSubmit } = useProductCreateHelper();

	return (
		<AppPageLayout title={t(resources.title)}>
			<PermissionGate minimum={ROLES.operator}>
				<AppCard>
					<ProductFormBlock
						categories={categoryOptions}
						isSubmitting={isSubmitting}
						onCancel={onCancel}
						onSubmit={onSubmit}
					/>
				</AppCard>
			</PermissionGate>
		</AppPageLayout>
	);
}
