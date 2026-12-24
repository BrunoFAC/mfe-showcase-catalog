import packageJson from "../../package.json" with { type: "json" };

const SINGLETON_PACKAGES = [
	"react",
	"react-dom",
	"react-router",
	"zustand",
	"@tanstack/react-query",
	"i18next",
	"react-i18next",
	"@mantine/core",
	"@mantine/hooks",
	"@mantine/notifications",
	"msw",
] as const;

type SingletonPackage = (typeof SINGLETON_PACKAGES)[number];

const getVersion = (name: SingletonPackage) => {
	const version: string | undefined = packageJson.dependencies[name];
	if (!version) throw new Error(`Singleton "${name}" missing from package.json dependencies`);
	return version;
};

/**
 * Every app shares these as singletons, at the exact version pinned in its own package.json.
 * The four repos pin the same versions; platform/scripts/checkSingletons.mjs guards drift (ADR-008).
 */
export const sharedDependencies = Object.fromEntries(
	SINGLETON_PACKAGES.map((name) => [
		name,
		{ singleton: true, requiredVersion: getVersion(name), strictVersion: false },
	]),
);
