/**
 * Turns tokens/tokens.ts into CSS custom properties (app/tokens.css), and
 * provides the maths the design system and tests share: contrast ratios and
 * the spring curve. Run `pnpm tokens` after changing tokens.ts; a unit test
 * fails if app/tokens.css is out of date.
 */
import {
  borderWidth,
  breakpoints,
  colorRoles,
  componentColors,
  componentSizes,
  fontFamilies,
  fontWeights,
  glass,
  iconSize,
  layoutGrid,
  letterSpacing,
  modeOpacity,
  motion,
  opacity,
  primitives,
  quietStateLayer,
  radius,
  shadows,
  spacing,
  stateLayers,
  typeScale,
  widths,
} from "./tokens.ts";

type Mode = "light" | "dark";

/** px to rem, trimmed (16px = 1rem). */
function rem(px: number): string {
  if (px === 0) return "0";
  return `${Number((px / 16).toFixed(4))}rem`;
}

/** The hex value a role resolves to in a mode. */
export function roleHex(role: keyof typeof colorRoles, mode: Mode): string {
  return primitives[colorRoles[role][mode]];
}

function hexToRgb(hex: string): [number, number, number] {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255];
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex).map((channel) => {
    const c = channel / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio between two hex colours (1 to 21). */
export function contrastRatio(a: string, b: string): number {
  const [light, dark] = [relativeLuminance(a), relativeLuminance(b)].sort(
    (x, y) => y - x,
  );
  return (light + 0.05) / (dark + 0.05);
}

/**
 * The colour you see when `top` is laid over `bottom` at `alpha` (0 to 1),
 * e.g. the glass tint over the page behind it, or a state layer over a
 * button. Returns hex.
 */
export function blend(top: string, bottom: string, alpha: number): string {
  const a = hexToRgb(top);
  const b = hexToRgb(bottom);
  const mixed = a.map((channel, i) => Math.round(channel * alpha + b[i] * (1 - alpha)));
  return `#${mixed.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

export const contrastMinimums = { text: 4.5, "large-text": 3, ui: 3 } as const;

/**
 * A spring as a CSS `linear()` curve. Uses the same duration-and-bounce
 * model as the Motion library: stiffness = (2π / duration)², damping ratio
 * = 1 − bounce. Returns the curve and how long it runs until it has
 * visibly settled (within 0.1% of the end).
 */
export function springCurve({
  duration,
  bounce,
}: {
  duration: number;
  bounce: number;
}): {
  easing: string;
  durationMs: number;
} {
  const omega = (2 * Math.PI) / duration;
  const zeta = Math.min(Math.max(1 - bounce, 0.05), 1);
  const tolerance = 0.001;
  let position: (t: number) => number;
  let settle: number;
  if (zeta < 1) {
    const omegaD = omega * Math.sqrt(1 - zeta * zeta);
    const ratio = (zeta * omega) / omegaD;
    position = (t) =>
      1 -
      Math.exp(-zeta * omega * t) *
        (Math.cos(omegaD * t) + ratio * Math.sin(omegaD * t));
    settle = Math.log(Math.sqrt(1 + ratio * ratio) / tolerance) / (zeta * omega);
  } else {
    position = (t) => 1 - Math.exp(-omega * t) * (1 + omega * t);
    settle = 0;
    while (1 - position(settle) > tolerance) settle += 0.005;
  }
  const samples = 40;
  const points: string[] = [];
  for (let i = 0; i <= samples; i++) {
    const value = i === samples ? 1 : position((settle * i) / samples);
    points.push(String(Number(value.toFixed(4))));
  }
  return {
    easing: `linear(${points.join(", ")})`,
    durationMs: Math.round(settle * 1000),
  };
}

function declarations(
  entries: Array<[string, string | number]>,
  indent = "  ",
): string {
  return entries.map(([name, value]) => `${indent}--${name}: ${value};`).join("\n");
}

function modeBlock(mode: Mode): string {
  const entries: Array<[string, string]> = [];
  for (const role of Object.keys(colorRoles) as Array<keyof typeof colorRoles>) {
    entries.push([`color-${role}`, roleHex(role, mode)]);
  }
  for (const [name, role] of Object.entries(componentColors)) {
    entries.push([`color-${name}`, `var(--color-${role})`]);
  }
  for (const [name, value] of Object.entries(shadows)) {
    entries.push([`shadow-${name}`, value[mode]]);
  }
  for (const [name, value] of Object.entries(modeOpacity)) {
    entries.push([`opacity-${name}`, String(value[mode])]);
  }
  for (const [name, value] of Object.entries(quietStateLayer)) {
    const { color, opacity: alpha } = value[mode];
    entries.push([`state-layer-quiet-${name}`, `rgb(${color.join(" ")} / ${alpha})`]);
  }
  return declarations(entries);
}

function typeSizes(
  breakpoint: "phone" | "tablet" | "desktop",
): Array<[string, string]> {
  return Object.entries(typeScale).map(([step, spec]) => [
    `type-${step}-size`,
    rem(spec.size[breakpoint]),
  ]);
}

export function buildTokensCss(): string {
  const { patterns } = motion;
  const flip = springCurve(patterns["flip-up"].spring);
  const easing = (name: keyof typeof motion.easing) => `var(--motion-easing-${name})`;
  const base: Array<[string, string | number]> = [
    ["font-title", fontFamilies.title],
    ["font-body", fontFamilies.body],
    ...Object.entries(fontWeights).map(([k, v]): [string, number] => [
      `font-weight-${k}`,
      v,
    ]),
    ...Object.entries(letterSpacing).map(([k, v]): [string, string] => [
      `tracking-${k}`,
      v,
    ]),
    ...typeSizes("phone"),
    ...Object.entries(typeScale).flatMap(
      ([step, spec]): Array<[string, string | number]> => [
        [`type-${step}-line-height`, spec.lineHeight],
        [`type-${step}-font`, `var(--font-${spec.font})`],
        [`type-${step}-weight`, `var(--font-weight-${spec.weight})`],
        [`type-${step}-tracking`, `var(--tracking-${spec.tracking})`],
      ],
    ),
    ...Object.entries(spacing).map(([k, v]): [string, string] => [
      `space-${k}`,
      rem(v),
    ]),
    ...Object.entries(borderWidth).map(([k, v]): [string, string] => [
      `border-${k}`,
      `${v}px`,
    ]),
    ...Object.entries(radius).map(([k, v]): [string, string] => [
      `radius-${k}`,
      k === "round" ? `${v}px` : rem(v),
    ]),
    ...Object.entries(opacity).map(([k, v]): [string, number] => [`opacity-${k}`, v]),
    ...Object.entries(stateLayers).map(([k, v]): [string, string] => [
      `state-layer-${k}`,
      `rgb(${v.color.join(" ")} / ${v.opacity})`,
    ]),
    ["glass-mix", `${glass.opacity * 100}%`],
    ["glass-mix-dense", `${glass.denseOpacity * 100}%`],
    ["glass-blur", rem(glass.blur)],
    ...Object.entries(componentSizes).map(([k, v]): [string, string] => [
      `size-${k}`,
      rem(v),
    ]),
    ...Object.entries(iconSize).map(([k, v]): [string, string] => [
      `icon-size-${k}`,
      rem(v),
    ]),
    ["width-content", rem(widths.content)],
    ["width-page", rem(widths.page)],
    ["layout-gutter", rem(layoutGrid.gutter.phone)],
    ["layout-columns", layoutGrid.columns.phone],
    ["layout-gap", rem(layoutGrid.gap.phone)],
    ...Object.entries(motion.duration).map(([k, v]): [string, string] => [
      `motion-duration-${k}`,
      `${v}ms`,
    ]),
    ...Object.entries(motion.easing).map(([k, v]): [string, string] => [
      `motion-easing-${k}`,
      `cubic-bezier(${v.join(", ")})`,
    ]),
    ["motion-stagger", `${motion.stagger}ms`],
    ["motion-linger", `${motion.linger}ms`],
    ["motion-fade-in-duration", `${patterns["fade-in"].duration}ms`],
    ["motion-fade-in-easing", easing(patterns["fade-in"].easing)],
    ["motion-flip-up-duration", `${flip.durationMs}ms`],
    ["motion-flip-up-easing", flip.easing],
    ["motion-flip-up-angle", `${patterns["flip-up"].angle}deg`],
    ["motion-flip-up-perspective", rem(patterns["flip-up"].perspective)],
    ["motion-slide-down-duration", `${patterns["slide-down"].duration}ms`],
    ["motion-slide-down-easing", easing(patterns["slide-down"].easing)],
    ["motion-slide-down-distance", rem(patterns["slide-down"].distance)],
    ["motion-slide-in-duration", `${patterns["slide-in"].duration}ms`],
    ["motion-slide-in-easing", easing(patterns["slide-in"].easing)],
    ["motion-slide-in-distance", rem(patterns["slide-in"].distance)],
    ["motion-dropdown-duration", `${patterns.dropdown.duration}ms`],
    ["motion-dropdown-easing", easing(patterns.dropdown.easing)],
    ["motion-dropdown-distance", rem(patterns.dropdown.distance)],
    ["motion-dropdown-fade-start", patterns.dropdown.fadeStart],
    ["motion-drawer-duration", `${patterns.drawer.duration}ms`],
    ["motion-drawer-easing", easing(patterns.drawer.easing)],
    ["motion-drawer-fade-start", patterns.drawer.fadeStart],
    ["motion-mode-switch-duration", `${patterns["mode-switch"].duration}ms`],
    ["motion-mode-switch-easing", easing(patterns["mode-switch"].easing)],
    ["motion-mode-switch-pause", `${patterns["mode-switch"].pause}ms`],
    ["motion-mode-switch-fade", `${patterns["mode-switch"].fade}ms`],
    ["motion-rise-duration", `${patterns.rise.duration}ms`],
    ["motion-rise-easing", easing(patterns.rise.easing)],
    ["motion-rise-distance", rem(patterns.rise.distance)],
    ["motion-press-scale", patterns.press.scale],
    ["motion-press-duration", `${patterns.press.duration}ms`],
    ["motion-press-easing", easing(patterns.press.easing)],
  ];

  const atBreakpoint = (name: "tablet" | "desktop") =>
    `@media (min-width: ${breakpoints[name]}px) {\n  :root {\n${declarations(
      [
        ...typeSizes(name),
        ["layout-gutter", rem(layoutGrid.gutter[name])],
        ["layout-columns", String(layoutGrid.columns[name])],
        ["layout-gap", rem(layoutGrid.gap[name])],
      ],
      "    ",
    )}\n  }\n}`;

  return [
    "/* Generated from tokens/tokens.ts by `pnpm tokens`. Do not edit by hand. */",
    "",
    `:root,\n.light {\n${modeBlock("light")}\n}`,
    "",
    `.dark {\n${modeBlock("dark")}\n}`,
    "",
    `:root {\n${declarations(base)}\n}`,
    "",
    atBreakpoint("tablet"),
    "",
    atBreakpoint("desktop"),
    "",
  ].join("\n");
}
