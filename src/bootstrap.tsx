import { ModuleBoundary } from "shared/navigation";
import { Logger } from "shared/utils";

const STANDALONE_ENABLED = "true";
const LOG_AREA = "App";

/** Standalone mode (§12.6): the catalog on its own page, with the shared remote on :3002. */
const mountStandalone = async () => {
	const [{ mountStandaloneRemote }, { catalogMockHandlers, catalogRoutes }] = await Promise.all([
		import("shared/standalone"),
		import("./shared"),
	]);
	await mountStandaloneRemote({
		boundary: ModuleBoundary.catalog,
		handlers: catalogMockHandlers,
		routes: catalogRoutes,
	});
};

// Without PUBLIC_STANDALONE (set by `npm run dev:standalone`) the page stays empty: the host composes
// the remote through its "./shared" module, never through this entry.
if (import.meta.env.PUBLIC_STANDALONE === STANDALONE_ENABLED) {
	mountStandalone().catch((error: unknown) =>
		Logger.error(LOG_AREA, "Standalone mode failed to start", error),
	);
}
