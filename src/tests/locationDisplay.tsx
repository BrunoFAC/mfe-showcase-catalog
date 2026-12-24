import { useLocation } from "react-router";

/** Test id of the element that shows the current router location. */
export const LOCATION_TEST_ID = "router-location";

/** Shows pathname + search so tests can assert navigation (test-only, not user-facing). */
export function LocationDisplay() {
	const location = useLocation();

	return <output data-testid={LOCATION_TEST_ID}>{`${location.pathname}${location.search}`}</output>;
}
