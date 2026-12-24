import type { ProductStatus } from "@apiClient";
import { PRODUCT_STATUS_LABEL_KEYS } from "@constants";
import { useTranslationCatalog } from "@hooks";
import { AppTag } from "shared/components";

export type ProductStatusTagProps = { status: ProductStatus };

const STATUS_COLORS: Record<ProductStatus, string> = { active: "teal", archived: "gray" };

/** Product status as a coloured tag. */
export function ProductStatusTag({ status }: ProductStatusTagProps) {
	const { t } = useTranslationCatalog();

	return <AppTag color={STATUS_COLORS[status]}>{t(PRODUCT_STATUS_LABEL_KEYS[status])}</AppTag>;
}
