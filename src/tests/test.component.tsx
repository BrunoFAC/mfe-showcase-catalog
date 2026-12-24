import type { PropsWithChildren } from "react";
import { I18nextProvider } from "react-i18next";
import { API_NAMESPACE } from "shared/constants";
import { type FetchHandlers, FetchProvider, prepareApiRequest } from "shared/fetch";
import { i18nInstance } from "shared/i18n";
import { EMPLOYEE_FIXTURE } from "shared/mocks";
import { encodeSessionToken, ROLES, useSessionStore } from "shared/stores";
import { AppThemeProvider } from "shared/theme";

/** Absolute base URL for tests: Node's fetch cannot resolve relative URLs. */
export const TEST_API_BASE_URL = "http://localhost";

/** Token of tests that render without a session (hooks): the mock employee as admin. */
export const DEFAULT_TEST_TOKEN = encodeSessionToken({
	employeeId: EMPLOYEE_FIXTURE.id,
	role: ROLES.admin,
});

const TEST_FETCH_CONFIGS = {
	baseUrl: TEST_API_BASE_URL,
	cache: { cacheTime: 0, staleTime: 0 },
	retry: 0,
};

// Requests carry the session token like the host's, so the mock API's role and owner checks apply.
const TEST_FETCH_HANDLERS: FetchHandlers = {
	onRequestPrepare: (parts) => {
		const { language, token } = useSessionStore.getState();
		return prepareApiRequest(parts, { language, token: token ?? DEFAULT_TEST_TOKEN });
	},
};

/** Providers every component test needs: theme (test env), i18n and a fresh fetch namespace. */
export function TestProviders({ children }: PropsWithChildren) {
	return (
		<AppThemeProvider env="test">
			<I18nextProvider i18n={i18nInstance}>
				<FetchProvider
					configs={TEST_FETCH_CONFIGS}
					handlers={TEST_FETCH_HANDLERS}
					namespace={API_NAMESPACE}
				>
					{children}
				</FetchProvider>
			</I18nextProvider>
		</AppThemeProvider>
	);
}
