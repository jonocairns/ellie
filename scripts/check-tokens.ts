/**
 * Fails if a raw design value (hex colour, px size, arbitrary Tailwind
 * value, hard-coded duration or easing) appears in the site's code instead
 * of a token. Runs in `pnpm run ci`. Rules: tokens/check.ts.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";

import { findViolations } from "../tokens/check.ts";

const root = new URL("..", import.meta.url).pathname;
const folders = ["app", "components", "lib"];
const extensions = /\.(tsx?|css)$/;

/** Generated from the tokens, so raw values are expected. */
const generated = new Set(["app/tokens.css"]);

/**
 * TEMPORARY: Jono's May 2026 placeholder pages, rebuilt in M3 and M4
 * (Ellie, 3 Dec 2026). Remove each file from this list as it's rebuilt;
 * the list must be empty by the end of M4.
 */
const temporaryExceptions = new Set([
  "app/(site)/about/page.tsx",
  "app/(site)/page.tsx",
  "app/(site)/work/page.tsx",
  "app/(site)/work/[slug]/page.tsx",
  "app/(site)/not-found.tsx",
  "components/case-study/artifact-frame.tsx",
  "components/case-study/shell.tsx",
  "components/layout/page-shell.tsx",
  "components/layout/site-footer.tsx",
  "components/layout/site-header.tsx",
  "components/layout/site-nav.tsx",
  "lib/og-image.tsx",
]);

function walk(folder: string): string[] {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? walk(path) : [path];
  });
}

let failures = 0;
for (const folder of folders) {
  for (const path of walk(join(root, folder))) {
    const file = relative(root, path);
    if (!extensions.test(file) || generated.has(file) || temporaryExceptions.has(file))
      continue;
    for (const v of findViolations(readFileSync(path, "utf8"))) {
      failures++;
      console.error(`${file}:${v.line}  ${v.rule}: ${v.match}`);
    }
  }
}

if (failures > 0) {
  console.error(
    `\nToken check failed: ${failures} raw value(s). See docs/M2-tokens-plan.md.`,
  );
  process.exit(1);
}
console.log(
  `Token check passed (${temporaryExceptions.size} placeholder files temporarily excepted until M4).`,
);
