import { pluginModuleFederation } from "@module-federation/rsbuild-plugin";
import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import {
	getRemoteEntry,
	getRemoteServerConfig,
	isDevelopment,
	sharedDependencies,
} from "./config/rsbuild";

const isDev = isDevelopment();

export default defineConfig({
	plugins: [
		pluginReact(),
		pluginModuleFederation({
			name: "catalog",
			exposes: { "./shared": "./src/shared/index.ts" },
			remotes: { shared: getRemoteEntry("shared", isDev) },
			shared: sharedDependencies,
			// Remotes load only when imported: "version-first" would fetch every remote at startup and
			// a single unreachable remote would block the whole app (failure isolation, §4.1 rule 8).
			shareStrategy: "loaded-first", // Generates dist/@mf-types for the host; shared's types come from the committed @mf-types.
			dts: { consumeTypes: false, generateTypes: true },
			// Types come from the committed @mf-types (types:sync): no dev type-hints websocket, which the
			// host CSP would otherwise have to allow on the plugin's own port (ADR-019).
			dev: { disableDynamicRemoteTypeHints: true },
		}),
	],
	server: getRemoteServerConfig("catalog"),
	// No lazy compilation in dev: compiling a screen on its first request cost 6–15 s per page (§34).
	dev: { assetPrefix: true, lazyCompilation: false },
	output: { assetPrefix: "auto" },
	source: { entry: { index: "./src/index.ts" } },
});
