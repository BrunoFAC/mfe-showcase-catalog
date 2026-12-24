import { CATALOG_OPERATIONS, PRODUCT_STATUS } from "@apiClient";
import { HTTP_STATUS } from "shared/constants";
import { mockError, mockResponse, requireRole, rpcHandler, withValidInput } from "shared/mocks";
import { ROLES } from "shared/stores";
import { z } from "zod";
import { catalogDb } from "./catalog.db";

const NAME_MAX_LENGTH = 80;
const MAX_PAGE_SIZE = 100;
const MIN_PAGE = 1;
const NOT_FOUND_ERROR = { code: "PRODUCT_NOT_FOUND", message: "Product not found" };

const statusSchema = z.enum([PRODUCT_STATUS.active, PRODUCT_STATUS.archived]);

const retrieveProductsSchema = z.object({
	categoryId: z.string().optional(),
	pagination: z.object({
		pageNumber: z.number().int().min(MIN_PAGE),
		pageSize: z.number().int().min(MIN_PAGE).max(MAX_PAGE_SIZE),
	}),
	search: z.string().optional(),
	status: statusSchema.optional(),
});

const productIdSchema = z.object({ productId: z.number().int().positive() });

const productInputSchema = z.object({
	categoryId: z.string().min(1),
	name: z.string().trim().min(1).max(NAME_MAX_LENGTH),
	price: z.number().min(0),
	status: statusSchema,
	stock: z.number().int().min(0),
});

const notFound = () => mockError(HTTP_STATUS.notFound, [NOT_FOUND_ERROR]);

/**
 * Mock handlers of the catalog operations, backed by the in-memory catalog DB. Each checks the role
 * of the session token (§29): read for every role, create/update for operators, delete for admins.
 * Products are catalogue-wide (no ownership).
 */
export const catalogHandlers = [
	rpcHandler(CATALOG_OPERATIONS.retrieveProducts, (request) =>
		requireRole(request, ROLES.viewer, () =>
			withValidInput(retrieveProductsSchema, request.data, (input) =>
				mockResponse(catalogDb.list(input)),
			),
		),
	),
	rpcHandler(CATALOG_OPERATIONS.retrieveProduct, (request) =>
		requireRole(request, ROLES.viewer, () =>
			withValidInput(productIdSchema, request.data, ({ productId }) => {
				const product = catalogDb.find(productId);
				return product ? mockResponse(product) : notFound();
			}),
		),
	),
	rpcHandler(CATALOG_OPERATIONS.createProduct, (request) =>
		requireRole(request, ROLES.operator, () =>
			withValidInput(productInputSchema, request.data, (input) =>
				mockResponse(catalogDb.create(input)),
			),
		),
	),
	rpcHandler(CATALOG_OPERATIONS.updateProduct, (request) =>
		requireRole(request, ROLES.operator, () =>
			withValidInput(
				productInputSchema.extend(productIdSchema.shape),
				request.data,
				({ productId, ...input }) => {
					const updated = catalogDb.update(productId, input);
					return updated ? mockResponse(updated) : notFound();
				},
			),
		),
	),
	rpcHandler(CATALOG_OPERATIONS.deleteProduct, (request) =>
		requireRole(request, ROLES.admin, () =>
			withValidInput(productIdSchema, request.data, ({ productId }) =>
				catalogDb.remove(productId) ? mockResponse({ deleted: true }) : notFound(),
			),
		),
	),
];
