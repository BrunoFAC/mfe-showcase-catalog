import { afterEach, describe, expect, it, vi } from "vitest";
import { getRemoteBaseUrl, getRemoteEntry, toRemoteUrlVariable } from "./remoteUrl";

describe("getRemoteBaseUrl", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it.each([
		[true, "http://localhost:3001/"],
		[false, "/mfe/catalog/"],
	] as const)("uses the default base when isDev=%s", (isDev, expected) => {
		vi.stubEnv(toRemoteUrlVariable("catalog"), "");
		expect(getRemoteBaseUrl("catalog", isDev)).toBe(expected);
	});

	it.each([
		["https://cdn.example.com/catalog", "https://cdn.example.com/catalog/"],
		["https://cdn.example.com/catalog/", "https://cdn.example.com/catalog/"],
	])("prefers the env override %s and ends it with a slash", (override, expected) => {
		vi.stubEnv(toRemoteUrlVariable("catalog"), override);
		expect(getRemoteBaseUrl("catalog", false)).toBe(expected);
		expect(getRemoteBaseUrl("catalog", true)).toBe(expected);
	});
});

describe("getRemoteEntry", () => {
	afterEach(() => {
		vi.unstubAllEnvs();
	});

	it("builds the manifest entry with the remote name", () => {
		vi.stubEnv(toRemoteUrlVariable("shared"), "");
		expect(getRemoteEntry("shared", true)).toBe("shared@http://localhost:3002/mf-manifest.json");
		expect(getRemoteEntry("shared", false)).toBe("shared@/mfe/shared/mf-manifest.json");
	});

	it("names the override variable after the app", () => {
		expect(toRemoteUrlVariable("orders")).toBe("PUBLIC_ORDERS_REMOTE_URL");
	});
});
