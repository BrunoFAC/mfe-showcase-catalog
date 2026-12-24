/** A non-2xx response; carries the parsed body so handlers can read the correlation id synchronously. */
export declare class FetchError extends Error {
    readonly body: unknown;
    readonly status: number;
    constructor(status: number, body: unknown);
}
