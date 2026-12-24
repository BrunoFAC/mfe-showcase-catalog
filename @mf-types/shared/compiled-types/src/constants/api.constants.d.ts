/** Fetch namespace registered by the host FetchProvider and used by every endpoint hook. */
export declare const API_NAMESPACE = "acmeApi";
export declare const HTTP_STATUS: {
    readonly ok: 200;
    readonly badRequest: 400;
    readonly unauthorized: 401;
    readonly forbidden: 403;
    readonly notFound: 404;
    readonly internalServerError: 500;
};
/**
 * Freshness (ms) of reference data that almost never changes (categories, order statuses, roles).
 * Product and order queries keep the global cache settings.
 */
export declare const REFERENCE_DATA_STALE_TIME_MS: number;
