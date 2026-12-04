import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

import {
  breakpoints,
  colorRoles,
  componentColors,
  componentSizes,
  fontFamilies,
  fontWeights,
  iconSize,
  letterSpacing,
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
  // (e.g. `type-${step}` on /styleguide), which Tailwind can't spot.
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
      opacity: fromKeys(Object.keys(opacity), (key) => `var(--opacity-${key})`),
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
        // data-demo="hover" freezes the hover look for /styleguide.
        '.state-layer:hover::after, .state-layer[data-demo="hover"]::after': {
          opacity: "1",
        },
        // The current page's item: the stronger "selected" layer.
        '.state-layer[aria-current="page"]::after': {
          background: "var(--state-layer-selected)",
          opacity: "1",
        },
        ".state-layer:disabled::after": { opacity: "0" },
      });
    }),
    // Frosted glass: a see-through page colour with the content behind it
    // blurred (glass tokens). Solid where the browser can't blur.
    plugin(({ addComponents }) => {
      addComponents({
        ".glass": {
          backgroundColor: "var(--color-background)",
        },
        "@supports (backdrop-filter: blur(0)) or (-webkit-backdrop-filter: blur(0))": {
          ".glass": {
            backgroundColor:
              "color-mix(in srgb, var(--color-background) var(--glass-mix), transparent)",
            backdropFilter: "blur(var(--glass-blur))",
            WebkitBackdropFilter: "blur(var(--glass-blur))",
          },
        },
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
            },
          ]),
        ),
      );
    }),
  ],
} satisfies Config;

export default config;
