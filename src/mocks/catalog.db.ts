import type {
	ProductDto,
	ProductInputDto,
	RetrieveProductsInputDto,
	RetrieveProductsOutputDto,
} from "@apiClient";
import { PRODUCT_FIXTURES } from "./catalog.fixtures";

type ProductFilters = Omit<RetrieveProductsInputDto, "pagination">;

const FIRST_PAGE = 1;
const NO_ID = 0;
const ID_STEP = 1;

const cloneFixtures = () => PRODUCT_FIXTURES.map((entry) => ({ ...entry }));

// Module state: create, edit and delete persist during the browser session (§18.2).
const state = { products: cloneFixtures() };

const now = () => new Date().toISOString();

const matches = (product: ProductDto, { categoryId, search, status }: ProductFilters) =>
	(!search || (product.name ?? "").toLowerCase().includes(search.trim().toLowerCase())) &&
	(!categoryId || product.categoryId === categoryId) &&
	(!status || product.status === status);

const find = (productId: number) => state.products.find((entry) => entry.id === productId);

/** In-memory products table of the catalog mock API. */
export const catalogDb = {
	create: (input: ProductInputDto): ProductDto => {
		const id = Math.max(NO_ID, ...state.products.map((entry) => entry.id)) + ID_STEP;
		const created = { ...input, id, updatedAt: now() };
		state.products = [created, ...state.products];
		return created;
	},
	find,
	list: ({ pagination, ...filters }: RetrieveProductsInputDto): RetrieveProductsOutputDto => {
		const filtered = state.products.filter((entry) => matches(entry, filters));
		const start = (pagination.pageNumber - FIRST_PAGE) * pagination.pageSize;
		return {
			items: filtered.slice(start, start + pagination.pageSize),
			pagination: { ...pagination, totalItems: filtered.length },
		};
	},
	remove: (productId: number) => {
		const exists = find(productId) !== undefined;
		state.products = state.products.filter((entry) => entry.id !== productId);
		return exists;
	},
	reset: () => {
		state.products = cloneFixtures();
	},
	update: (productId: number, input: ProductInputDto): ProductDto | undefined => {
		const current = find(productId);
		if (!current) return undefined;
		const updated = { ...current, ...input, updatedAt: now() };
		state.products = state.products.map((entry) => (entry.id === productId ? updated : entry));
		return updated;
	},
};
