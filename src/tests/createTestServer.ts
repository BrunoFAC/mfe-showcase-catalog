import type { RequestHandler } from "msw";
import { setupServer } from "msw/node";
import { afterAll, afterEach, beforeAll } from "vitest";

/** MSW Node server with the given handlers; unhandled requests fail the test. */
export const createTestServer = (...handlers: RequestHandler[]) => {
	const server = setupServer(...handlers);
	beforeAll(() => server.listen({ onUnhandledRequest: "error" }));
	afterEach(() => server.resetHandlers());
	afterAll(() => server.close());
	return server;
};
