import { PRODUCT_STATUS } from "@apiClient";
import { PRODUCT_STATUS_LABEL_KEYS } from "@constants";
import { useTranslationCatalog } from "@hooks";
import type { SelectOption } from "@utils";
import { Controller } from "react-hook-form";
import {
	AppButton,
	AppGroup,
	AppInput,
	AppNumberInput,
	AppSelect,
	AppSimpleGrid,
	AppStack,
} from "shared/components";
import { useUnsavedChangesGuard } from "shared/hooks";
import {
	MIN_PRICE,
	MIN_STOCK,
	PRICE_DECIMALS,
	type ProductForm,
	useProductModel,
} from "./product.model";

export type ProductFormBlockProps = {
	categories: SelectOption[];
	defaultValues?: ProductForm;
	isSubmitting: boolean;
	onCancel: () => void;
	/** Saves and navigates; a rejection keeps the user on the form (the error toast explains). */
	onSubmit: (values: ProductForm) => Promise<void>;
};

const resources = {
	cancel: "forms.product.cancel",
	category: "products.fields.category",
	name: "products.fields.name",
	price: "products.fields.price",
	save: "forms.product.save",
	status: "products.fields.status",
	stock: "products.fields.stock",
} as const;

const toNumberOrNaN = (value: number | string) => (typeof value === "number" ? value : Number.NaN);
const toNumberInputValue = (value: number) => (Number.isNaN(value) ? "" : value);

/** Product create/edit form (shared by both screens); guards unsaved changes (C4). */
export function ProductFormBlock({
	categories,
	defaultValues,
	isSubmitting,
	onCancel,
	onSubmit,
}: ProductFormBlockProps) {
	const { t } = useTranslationCatalog();
	const model = useProductModel(defaultValues);
	const guard = useUnsavedChangesGuard(model.formState.isDirty);
	const translate = (message?: string) => (message ? t(message) : undefined);
	const statusOptions = Object.values(PRODUCT_STATUS).map((status) => ({
		label: t(PRODUCT_STATUS_LABEL_KEYS[status]),
		value: status,
	}));

	const submit = model.handleSubmit(async (values) => {
		try {
			await guard.runWithoutGuard(() => onSubmit(values));
		} catch {
			return;
		}
	});

	return (
		<form noValidate onSubmit={(event) => void submit(event)}>
			<AppStack gap="md" maw={640}>
				<Controller
					control={model.control}
					name="name"
					render={({ field, fieldState }) => (
						<AppInput
							{...field}
							error={translate(fieldState.error?.message)}
							label={t(resources.name)}
							required
						/>
					)}
				/>
				<Controller
					control={model.control}
					name="categoryId"
					render={({ field, fieldState }) => (
						<AppSelect
							data={categories}
							error={translate(fieldState.error?.message)}
							label={t(resources.category)}
							name={field.name}
							onBlur={field.onBlur}
							onChange={(value) => field.onChange(value ?? "")}
							ref={field.ref}
							required
							value={field.value || null}
						/>
					)}
				/>
				<AppSimpleGrid cols={{ base: 1, sm: 2 }}>
					<Controller
						control={model.control}
						name="price"
						render={({ field, fieldState }) => (
							<AppNumberInput
								decimalScale={PRICE_DECIMALS}
								error={translate(fieldState.error?.message)}
								label={t(resources.price)}
								min={MIN_PRICE}
								name={field.name}
								onBlur={field.onBlur}
								onChange={(value) => field.onChange(toNumberOrNaN(value))}
								ref={field.ref}
								required
								value={toNumberInputValue(field.value)}
							/>
						)}
					/>
					<Controller
						control={model.control}
						name="stock"
						render={({ field, fieldState }) => (
							<AppNumberInput
								allowDecimal={false}
								error={translate(fieldState.error?.message)}
								label={t(resources.stock)}
								min={MIN_STOCK}
								name={field.name}
								onBlur={field.onBlur}
								onChange={(value) => field.onChange(toNumberOrNaN(value))}
								ref={field.ref}
								required
								value={toNumberInputValue(field.value)}
							/>
						)}
					/>
				</AppSimpleGrid>
				<Controller
					control={model.control}
					name="status"
					render={({ field }) => (
						<AppSelect
							allowDeselect={false}
							data={statusOptions}
							label={t(resources.status)}
							name={field.name}
							onChange={(value) => field.onChange(value ?? PRODUCT_STATUS.active)}
							ref={field.ref}
							value={field.value}
						/>
					)}
				/>
				<AppGroup justify="flex-end">
					<AppButton onClick={onCancel} variant="default">
						{t(resources.cancel)}
					</AppButton>
					<AppButton loading={isSubmitting} type="submit">
						{t(resources.save)}
					</AppButton>
				</AppGroup>
			</AppStack>
		</form>
	);
}
