/**
 * The token check: finds raw design values that should be tokens.
 * Used by scripts/check-tokens.ts (part of `pnpm run ci`) and unit tests.
 */

export type Violation = { line: number; rule: string; match: string };

const rules: Array<{ rule: string; pattern: RegExp }> = [
  {
    rule: "hex colour (use a colour token)",
    pattern: /(?<![&\w])#[0-9a-fA-F]{3,8}\b/g,
  },
  {
    rule: "raw colour function (use a colour token)",
    pattern: /\b(?:rgba?|hsla?|oklch)\(/g,
  },
  {
    rule: "raw size in px/rem/em (use a type, spacing or radius token)",
    pattern: /(?<![\w.-])\d*\.?\d+(?:px|rem|em)\b/g,
  },
  {
    rule: "arbitrary Tailwind value (use a token class)",
    // e.g. mt-[13px], tracking-[0.14em], grid-cols-[1fr_2fr]. Arbitrary
    // *variants* such as data-[state=open]: are selectors, not values.
    pattern:
      /(?<![\w-])(?!(?:group-|peer-)?(?:data|aria|supports)-\[)[a-z][\w-]*-\[[^\]\s]+\](?!:)/g,
  },
  {
    // 200ms, 0.4s, .4s, or "transition ... 1s". Not "2020s" in prose.
    rule: "hard-coded duration (use a motion token)",
    pattern:
      /(?<![\w.-])(?:(?:[1-9]\d*(?:\.\d+)?|0?\.\d+)ms|\d*\.\d+s)\b|(?:transition|animation|duration|delay)[^;\n"]*?(?<![\w.-])[1-9]\d*s\b/g,
  },
  {
    rule: "hard-coded easing (use a motion token)",
    pattern: /\b(?:cubic-bezier|linear)\(/g,
  },
];

/** Lines containing `token-check-ignore` are skipped (must say why). */
export function findViolations(source: string): Violation[] {
  const violations: Violation[] = [];
  source.split("\n").forEach((text, index) => {
    if (text.includes("token-check-ignore")) return;
    for (const { rule, pattern } of rules) {
      for (const match of text.matchAll(pattern)) {
        violations.push({ line: index + 1, rule, match: match[0] });
      }
    }
  });
  return violations;
}
