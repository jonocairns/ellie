/** Writes app/tokens.css from tokens/tokens.ts. Run with `pnpm tokens`. */
import { writeFileSync } from "node:fs";

import { buildTokensCss } from "../tokens/build.ts";

writeFileSync(new URL("../app/tokens.css", import.meta.url), buildTokensCss());
console.log("Wrote app/tokens.css");
