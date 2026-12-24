import { type AppName, PORTS } from "./ports";

const PROD_BASE_PATH = "/mfe";
const LOCAL_ORIGIN = "http://localhost";
const MANIFEST_FILE = "mf-manifest.json";

/** Origin of an app's dev server. */
export const getLocalOrigin = (name: AppName) => `${LOCAL_ORIGIN}:${PORTS[name]}`;

/** Env variable that overrides the base URL of a remote (PUBLIC_<NAME>_REMOTE_URL). */
export const toRemoteUrlVariable = (name: AppName) => `PUBLIC_${name.toUpperCase()}_REMOTE_URL`;

/**
 * Base URL of a remote: env override first, then localhost:<port> in development,
 * then the single-origin production path (/mfe/<name>/).
 */
export const getRemoteBaseUrl = (name: AppName, isDev: boolean): string => {
	const override = process.env[toRemoteUrlVariable(name)];
	if (override) return override.endsWith("/") ? override : `${override}/`;
	return isDev ? `${getLocalOrigin(name)}/` : `${PROD_BASE_PATH}/${name}/`;
};

/** Module Federation remote entry ("<name>@<base>mf-manifest.json"). */
export const getRemoteEntry = (name: AppName, isDev: boolean) =>
	`${name}@${getRemoteBaseUrl(name, isDev)}${MANIFEST_FILE}`;
