import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import type { PropsWithChildren } from "react";

export type QueryClientTestProviderProps = PropsWithChildren<{ client: QueryClient }>;

/** Bare QueryClientProvider for endpoint-hook tests that inspect the cache. */
export function QueryClientTestProvider({ children, client }: QueryClientTestProviderProps) {
	return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}

/** Query client without retries, for hook tests. */
export const createHookTestQueryClient = () =>
	new QueryClient({ defaultOptions: { queries: { retry: false } } });
