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
  // `hover:` only where there's a mouse: phones leave it stuck on after a tap.
  future: { hoverOnlyWhenSupported: true },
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
    // `press:` is "while it's pressed": a mouse button or finger down
    // (`data-pressed` is set by the tooltip code, as phones don't reliably
    // say so in CSS), or frozen for /design-system.
    plugin(({ addVariant }) => {
      addVariant("press", ["&:active", "&[data-pressed]", '&[data-demo="pressed"]']);
    }),
    // State layer: `state-layer` adds a see-through overlay that fades in on
    // hover and goes stronger while pressed, over the component's own colour
    // but under its content. Something inside a pressed `group` (the work
    // card's link, the light/dark switch's knob) reacts with it.
    plugin(({ addComponents }) => {
      const pressed = ':is(:active, [data-pressed], [data-demo="pressed"])';
      addComponents({
        ".state-layer": {
          "--layer-hover": "var(--state-layer-hover)",
          "--layer-pressed": "var(--state-layer-pressed)",
          position: "relative",
          isolation: "isolate",
        },
        // Quiet things (no fill): the per-mode quiet overlays instead.
        ".state-layer-quiet": {
          "--layer-hover": "var(--state-layer-quiet-hover)",
          "--layer-pressed": "var(--state-layer-quiet-pressed)",
        },
        ".state-layer::after": {
          content: '""',
          position: "absolute",
          inset: "0",
          zIndex: "-1",
          borderRadius: "inherit",
          backgroundColor: "var(--layer-hover)",
          opacity: "0",
          pointerEvents: "none",
          transitionProperty: "opacity, background-color",
          transitionDuration: "var(--motion-duration-fast)",
          transitionTimingFunction: "var(--motion-easing-in-out)",
        },
        // data-demo="hover" freezes the look for /design-system. Real hover
        // only where there's a mouse: phones leave it stuck on after a tap.
        '.state-layer[data-demo="hover"]::after': { opacity: "1" },
        "@media (hover: hover) and (pointer: fine)": {
          ".state-layer:hover::after": { opacity: "1" },
        },
        // Hover shows some other way (a fill, bolder lines).
        ".state-layer.state-layer-press-only::after": { opacity: "0" },
        // On at once, so a quick tap shows it; off gently.
        [`.state-layer${pressed}::after, .group${pressed} .state-layer::after`]: {
          backgroundColor: "var(--layer-pressed)",
          // A second layer on top, for buttons that need a bigger step.
          backgroundImage:
            "linear-gradient(var(--layer-pressed-more, transparent) 0 100%)",
          opacity: "1",
          transitionDuration: "0s",
        },
        ".state-layer:disabled::after": { opacity: "0" },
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
