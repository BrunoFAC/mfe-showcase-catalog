import { catalogHandlers } from "@mocks";
import { sharedHandlers } from "shared/mocks";
import { createTestServer } from "./createTestServer";

/** MSW server of the catalog tests: shared session/reference data plus the catalog API. */
export const catalogTestServer = createTestServer(...sharedHandlers, ...catalogHandlers);
