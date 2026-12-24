import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { defineConfig } from "vitest/config";

const ROOT = import.meta.dirname;
const SOURCE_DIR = path.join(ROOT, "src");
const SETUP_FILE = path.join(SOURCE_DIR, "tests", "test.setup.ts");
const SHARED_REPO = path.resolve(ROOT, "../shared");
const SHARED_EXPOSES_FILE = path.join(SHARED_REPO, "federation.exposes.json");
const FEDERATED_SHARED_PREFIX = "shared/";
const EXPOSE_KEY_PREFIX = "./";
/** Feature remotes whose "./shared" module this repo imports (host only). */
const FEATURE_REMOTES: readonly string[] = [];
const REMOTE_SHARED_ENTRY = "src/shared/index.ts";
/** Alias folders that also accept deep imports ("@screens/productList"). */
const DEEP_ALIAS_FOLDERS: readonly string[] = ["screens"];
/** Node's fetch cannot resolve relative URLs, so the API base URL is absolute under Vitest. */
const TEST_ENV = { PUBLIC_API_URL: "http://localhost" };
/**
 * The sibling ../shared source runs inside these tests: its imports must resolve to THIS repo's
 * node_modules (one React, one store, one QueryClient), never to ../shared/node_modules.
 */
const DEDUPE = [
	"@fontsource/inter",
	"@hookform/resolvers",
	"@mantine/core",
	"@mantine/dates",
	"@mantine/hooks",
	"@mantine/notifications",
	"@tabler/icons-react",
	"@tanstack/react-query",
	"dayjs",
	"i18next",
	"immer",
	"msw",
	"react",
	"react-dom",
	"react-hook-form",
	"react-i18next",
	"react-router",
	"zod",
	"zustand",
];

type Alias = { find: RegExp; replacement: string };

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const isStringRecord = (value: unknown): value is Record<string, string> =>
	typeof value === "object" &&
	value !== null &&
	Object.values(value).every((entry) => typeof entry === "string");

/** Vitest has no Module Federation: "shared/<module>" resolves to the sibling repo's source (§9). */
const toFederatedSharedAliases = (): Alias[] => {
	const exposes: unknown = JSON.parse(readFileSync(SHARED_EXPOSES_FILE, "utf8"));
	if (!isStringRecord(exposes)) throw new Error("../shared/federation.exposes.json is invalid");
	return Object.entries(exposes).map(([key, target]) => ({
		find: new RegExp(
			`^${escapeRegExp(`${FEDERATED_SHARED_PREFIX}${key.slice(EXPOSE_KEY_PREFIX.length)}`)}$`,
		),
		replacement: path.resolve(SHARED_REPO, target),
	}));
};

/** "<remote>/shared" resolves to that sibling remote's exposed source. */
const toFeatureRemoteAliases = (): Alias[] =>
	FEATURE_REMOTES.map((remote) => ({
		find: new RegExp(`^${remote}/shared$`),
		replacement: path.resolve(ROOT, `../${remote}`, REMOTE_SHARED_ENTRY),
	}));

/** One "@<folder>" alias per folder under src/, mirroring tsconfig paths (§6.4). */
const toFolderAliases = (): Alias[] =>
	readdirSync(SOURCE_DIR, { withFileTypes: true })
		.filter((entry) => entry.isDirectory())
		.flatMap(({ name }) => {
			const folder = path.join(SOURCE_DIR, name);
			const exact = { find: new RegExp(`^@${escapeRegExp(name)}$`), replacement: folder };
			const deep = {
				find: new RegExp(`^@${escapeRegExp(name)}/(.*)$`),
				replacement: `${folder}/$1`,
			};
			return DEEP_ALIAS_FOLDERS.includes(name) ? [exact, deep] : [exact];
		});

export default defineConfig({
	resolve: {
		alias: [...toFederatedSharedAliases(), ...toFeatureRemoteAliases(), ...toFolderAliases()],
		dedupe: DEDUPE,
	},
	test: {
		env: TEST_ENV,
		environment: "jsdom",
		setupFiles: existsSync(SETUP_FILE) ? [SETUP_FILE] : [],
	},
});
