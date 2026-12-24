import type { ReactElement } from "react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { EMPLOYEE_FIXTURE } from "shared/mocks";
import { AppModals } from "shared/modals";
import {
	encodeSessionToken,
	ROLES,
	type Role,
	useRemoteStore,
	useSessionStore,
} from "shared/stores";
import { LocationDisplay } from "./locationDisplay";
import { renderWithProviders } from "./renderWithProviders";

export type RenderScreenOptions = {
	/** Initial URL (pathname + search). */
	path?: string;
	role?: Role;
};

const ANY_PATH = "*";
const ROOT_PATH = "/";

/**
 * Renders a remote screen as the host would: the mock employee signed in with `role` (a real session
 * token, so the mock API's role and owner checks apply), every remote loaded, a router at `path`, the
 * modals mount and a LocationDisplay to assert navigation.
 */
export const renderScreen = (
	ui: ReactElement,
	{ path = ROOT_PATH, role = ROLES.operator }: RenderScreenOptions = {},
) => {
	useSessionStore.setState({
		activeRole: role,
		employeeId: EMPLOYEE_FIXTURE.id,
		roles: [role],
		token: encodeSessionToken({ employeeId: EMPLOYEE_FIXTURE.id, role }),
		user: { name: EMPLOYEE_FIXTURE.name },
	});
	useRemoteStore.setState({ loaded: { catalog: true, orders: true } });

	const router = createMemoryRouter(
		[
			{
				element: (
					<>
						{ui}
						<LocationDisplay />
						<AppModals />
					</>
				),
				path: ANY_PATH,
			},
		],
		{ initialEntries: [path] },
	);

	return { router, ...renderWithProviders(<RouterProvider router={router} />) };
};
