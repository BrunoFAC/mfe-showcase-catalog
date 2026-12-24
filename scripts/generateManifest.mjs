// Writes dist/manifest.json { name, version, buildDate } after the build, for the version check (§21).
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const SCOPE_PREFIX = /^@[^/]+\//;
const INDENTATION = 2;

const { name, version } = JSON.parse(readFileSync(path.join(ROOT, "package.json"), "utf8"));
const manifest = {
	buildDate: new Date().toISOString(),
	name: name.replace(SCOPE_PREFIX, ""),
	version,
};

writeFileSync(
	path.join(ROOT, "dist", "manifest.json"),
	`${JSON.stringify(manifest, null, INDENTATION)}\n`,
);
console.log(`dist/manifest.json → ${manifest.name}@${manifest.version}`);
