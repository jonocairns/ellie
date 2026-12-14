import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

import {
  borderWidth,
  breakpoints,
  colorRoles,
  componentColors,
  componentSizes,
  fontFamilies,
  fontWeights,
  iconSize,
  letterSpacing,
  modeOpacity,
  motion,
  opacity,
  radius,
  shadows,
  spacing,
  typeScale,
  widths,
} from "./tokens/tokens.ts";

/**
 * Tailwind offers only the design tokens (tokens/tokens.ts). Theme keys are
 * replaced, not extended, so Tailwind's built-in colours, sizes and spacing
 * don't exist and can't be used by accident. Values point at the CSS
 * custom properties in app/tokens.css, so light/dark mode and breakpoints
 * switch automatically.
 */
const fromKeys = (keys: readonly string[], toValue: (key: string) => string) =>
  Object.fromEntries(keys.map((key) => [key, toValue(key)]));

const config = {
  darkMode: ["class"],
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  // Always generate every type style, including ones only named in code
  // (e.g. `type-${step}` on /design-system), which Tailwind can't spot.
  safelist: Object.keys(typeScale).map((step) => `type-${step}`),
  theme: {
    screens: fromKeys(Object.keys(breakpoints), (key) => {
      return `${breakpoints[key as keyof typeof breakpoints]}px`;
    }),
    colors: {
      transparent: "transparent",
      current: "currentColor",
      inherit: "inherit",
      ...fromKeys(Object.keys(colorRoles), (role) => `var(--color-${role})`),
      ...fromKeys(Object.keys(componentColors), (name) => `var(--color-${name})`),
    },
    spacing: fromKeys(Object.keys(spacing), (key) => `var(--space-${key})`),
    // `size-*` sets width and height together: spacing steps plus icon sizes.
    size: {
      ...fromKeys(Object.keys(spacing), (key) => `var(--space-${key})`),
      ...Object.fromEntries(
        Object.keys(iconSize).map((key) => [`icon-${key}`, `var(--icon-size-${key})`]),
      ),
      full: "100%",
    },
    // `border` (and `border-t`, `border-b`...) is the thin token; `border-strong`
    // the 2px one. No other widths exist.
    borderWidth: {
      DEFAULT: "var(--border-thin)",
      "0": "0",
      ...fromKeys(Object.keys(borderWidth), (key) => `var(--border-${key})`),
    },
    borderRadius: fromKeys(Object.keys(radius), (key) => `var(--radius-${key})`),
    boxShadow: {
      none: "none",
      ...fromKeys(Object.keys(shadows), (key) => `var(--shadow-${key})`),
    },
    // Text sizes come only from the type styles (`type-*` classes below).
    fontSize: {},
    lineHeight: {},
    fontFamily: fromKeys(Object.keys(fontFamilies), (key) => `var(--font-${key})`),
    fontWeight: fromKeys(
      Object.keys(fontWeights),
      (key) => `var(--font-weight-${key})`,
    ),
    letterSpacing: fromKeys(
      Object.keys(letterSpacing),
      (key) => `var(--tracking-${key})`,
    ),
    maxWidth: {
      none: "none",
      full: "100%",
      ...fromKeys(Object.keys(widths), (key) => `var(--width-${key})`),
    },
    minWidth: {
      "0": "0",
      full: "100%",
      ...fromKeys(Object.keys(widths), (key) => `var(--width-${key})`),
    },
    transitionDuration: {
      ...fromKeys(
        Object.keys(motion.duration),
        (key) => `var(--motion-duration-${key})`,
      ),
      DEFAULT: "var(--motion-duration-fast)",
    },
    transitionTimingFunction: {
      ...fromKeys(Object.keys(motion.easing), (key) => `var(--motion-easing-${key})`),
      DEFAULT: "var(--motion-easing-in-out)",
    },
    transitionDelay: {},
    container: {
      center: true,
      padding: "var(--layout-gutter)",
      screens: { desktop: `${widths.page}px` },
    },
    extend: {
      width: fromKeys(Object.keys(componentSizes), (key) => `var(--size-${key})`),
      // Same component sizes for width and height together (`size-*`).
      size: fromKeys(Object.keys(componentSizes), (key) => `var(--size-${key})`),
      opacity: fromKeys(
        [...Object.keys(opacity), ...Object.keys(modeOpacity)],
        (key) => `var(--opacity-${key})`,
      ),
    },
  },
  plugins: [
    require("@tailwindcss/typography"),
    require("tailwindcss-animate"),
    // State layer: `state-layer` adds a see-through overlay (the hover
    // state layer token) that fades in on hover, over the component's own
    // colour but under its content.
    plugin(({ addComponents }) => {
      addComponents({
        ".state-layer": { position: "relative", isolation: "isolate" },
        ".state-layer::after": {
          content: '""',
          position: "absolute",
          inset: "0",
          zIndex: "-1",
          borderRadius: "inherit",
          background: "var(--state-layer-hover)",
          opacity: "0",
          pointerEvents: "none",
          transitionProperty: "opacity",
          transitionDuration: "var(--motion-duration-fast)",
          transitionTimingFunction: "var(--motion-easing-in-out)",
        },
        // data-demo="hover" (or "pressed": a press is also a hover) freezes
        // the look for /design-system.
        '.state-layer:hover::after, .state-layer[data-demo="hover"]::after, .state-layer[data-demo="pressed"]::after':
          {
            opacity: "1",
          },
        ".state-layer:disabled::after": { opacity: "0" },
        // Quiet things (no fill): the per-mode quiet overlay instead.
        ".state-layer-quiet::after": { background: "var(--state-layer-quiet)" },
      });
    }),
    // The layout grid: `layout-grid` splits its width into the token's
    // columns (4 / 8 / 12) with the token's gap. Children use col-span-*.
    plugin(({ addComponents }) => {
      addComponents({
        ".layout-grid": {
          display: "grid",
          gridTemplateColumns: "repeat(var(--layout-columns), minmax(0, 1fr))",
          columnGap: "var(--layout-gap)",
        },
      });
    }),
    // Type styles, like Figma text styles: `type-display`, `type-body`, ...
    plugin(({ addComponents }) => {
      addComponents(
        Object.fromEntries(
          Object.keys(typeScale).map((step) => [
            `.type-${step}`,
            {
              fontFamily: `var(--type-${step}-font)`,
              fontSize: `var(--type-${step}-size)`,
              lineHeight: `var(--type-${step}-line-height)`,
              fontWeight: `var(--type-${step}-weight)`,
              letterSpacing: `var(--type-${step}-tracking)`,
              ...("uppercase" in typeScale[step as keyof typeof typeScale]
                ? { textTransform: "uppercase" }
                : {}),
            },
          ]),
        ),
      );
    }),
  ],
} satisfies Config;

export default config;
