import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

/** A static or dynamic import of the screens barrel, which would put every screen in one chunk. */
const SCREENS_BARREL_IMPORT = /["']@screens["']/;
// Vitest runs from the repository root.
const MODULE_FILE = path.join(process.cwd(), "src", "modules", "module.catalog.ts");

describe("catalog route module chunks", () => {
	it("loads each screen from its own file, never through the screens barrel", () => {
		expect(readFileSync(MODULE_FILE, "utf8")).not.toMatch(SCREENS_BARREL_IMPORT);
	});
});
