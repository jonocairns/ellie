import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  blend,
  buildTokensCss,
  contrastMinimums,
  contrastRatio,
  roleHex,
  springCurve,
} from "@/tokens/build";
import { findViolations } from "@/tokens/check";
import { contrastPairs, glass, opacity } from "@/tokens/tokens";

describe("design tokens", () => {
  it("app/tokens.css is up to date with tokens/tokens.ts (run `pnpm tokens`)", () => {
    const onDisk = readFileSync(
      path.resolve(__dirname, "../../app/tokens.css"),
      "utf8",
    );
    expect(onDisk).toBe(buildTokensCss());
  });

  for (const mode of ["light", "dark"] as const) {
    for (const pair of contrastPairs) {
      it(`${mode}: ${pair.text} on ${pair.on} meets WCAG AA (${pair.minimum})`, () => {
        const ratio = contrastRatio(
          roleHex(pair.text, pair.textMode ?? mode),
          roleHex(pair.on, mode),
        );
        expect(ratio).toBeGreaterThanOrEqual(contrastMinimums[pair.minimum]);
      });
    }
  }

  // Glass: worst case is the opposite end of the palette showing through
  // (dark text behind the light-mode bar, light text behind the dark one).
  for (const mode of ["light", "dark"] as const) {
    for (const text of ["foreground", "muted-foreground"] as const) {
      it(`${mode}: ${text} on glass stays AA over the worst-case background`, () => {
        const glassColour = blend(
          roleHex("background", mode),
          roleHex("foreground", mode),
          glass.opacity,
        );
        expect(contrastRatio(roleHex(text, mode), glassColour)).toBeGreaterThanOrEqual(
          contrastMinimums.text,
        );
      });
    }
    for (const text of ["foreground", "muted-foreground", "accent-strong"] as const) {
      it(`${mode}: ${text} on dense glass (menu drawers) stays AA`, () => {
        const glassColour = blend(
          roleHex("background", mode),
          roleHex("foreground", mode),
          glass.denseOpacity,
        );
        expect(contrastRatio(roleHex(text, mode), glassColour)).toBeGreaterThanOrEqual(
          contrastMinimums.text,
        );
      });
    }
  }

  // Watermark labels on design system tiles: the tile's text colour,
  // faded, on the page colour; on the contact band, the band's text
  // (dark-mode foreground) in both modes.
  for (const mode of ["light", "dark"] as const) {
    for (const [on, textMode] of [
      ["background", mode],
      ["surface-band", "dark"],
    ] as const) {
      it(`${mode}: watermark label on ${on} stays AA`, () => {
        const label = blend(
          roleHex("foreground", textMode),
          roleHex(on, mode),
          opacity.watermark,
        );
        expect(contrastRatio(label, roleHex(on, mode))).toBeGreaterThanOrEqual(
          contrastMinimums.text,
        );
      });
    }
  }

  for (const mode of ["light", "dark"] as const) {
    it(`${mode}: muted text on the tinted type column stays AA`, () => {
      const column = blend(
        roleHex("tint", mode),
        roleHex("background", mode),
        opacity.tint,
      );
      expect(
        contrastRatio(roleHex("muted-foreground", mode), column),
      ).toBeGreaterThanOrEqual(contrastMinimums.text);
    });
  }

  it("the favicon (app/icon.svg) uses the brand and accent token colours", () => {
    const icon = readFileSync(path.resolve(__dirname, "../../app/icon.svg"), "utf8");
    for (const mode of ["light", "dark"] as const) {
      expect(icon).toContain(roleHex("brand", mode));
      expect(icon).toContain(roleHex("accent", mode));
    }
  });

  it("calculates known contrast ratios", () => {
    expect(contrastRatio("#000000", "#FFFFFF")).toBeCloseTo(21, 5);
    expect(contrastRatio("#777777", "#777777")).toBeCloseTo(1, 5);
  });

  it("builds a spring curve that ends at rest", () => {
    const { easing, durationMs } = springCurve({ duration: 0.4, bounce: 0.2 });
    expect(easing.startsWith("linear(0,")).toBe(true);
    expect(easing.endsWith(", 1)")).toBe(true);
    expect(durationMs).toBeGreaterThan(400);
  });
});

describe("token check", () => {
  it.each([
    ['<div style={{ color: "#ff8400" }} />', "hex colour"],
    ["color: rgb(0 0 0);", "raw colour function"],
    ['className="mt-[13px]"', "arbitrary Tailwind value"],
    ['className="tracking-[0.14em]"', "arbitrary Tailwind value"],
    ["font-size: 14px;", "raw size"],
    ["transition: opacity 0.4s;", "hard-coded duration"],
    ["transition-duration: 200ms;", "hard-coded duration"],
    ["ease: cubic-bezier(0, 0, 1, 1);", "hard-coded easing"],
  ])("flags %s", (source, rule) => {
    expect(findViolations(source).some((v) => v.rule.startsWith(rule))).toBe(true);
  });

  it.each([
    'className="type-body mt-6 text-accent-strong shadow-low rounded-medium"',
    'className="data-[state=open]:animate-in"',
    "transition-duration: var(--motion-duration-fast);",
    "transition-delay: 0s;",
    'href="#main-content"',
    "years 2016 to 2026, the 2020s",
    'const x = "#abc"; // token-check-ignore: example',
  ])("allows %s", (source) => {
    expect(findViolations(source)).toEqual([]);
  });
});
