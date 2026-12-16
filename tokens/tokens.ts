/**
 * Design tokens: the single source of truth for every design value.
 *
 * Plain-language summary: this file is the site's paint chart and type
 * spec. Components never use raw values; they use the names defined here.
 * `pnpm tokens` turns this file into `app/tokens.css` (what the browser
 * reads), and `tailwind.config.ts` reads it to offer only these names.
 *
 * Units: sizes are written in px here because that's how we talk about them
 * (decided 3 Dec 2026). The generator converts them to rem (px ÷ 16) so
 * text grows with the visitor's browser text-size setting.
 *
 * Decisions and the comparison with the live Framer site:
 * docs/M2-tokens-plan.md.
 *
 * This file must not import anything: it is read by Node scripts, Tailwind
 * and Next.js alike.
 *
 * Naming rules (agreed 3 Dec 2026), so the system can grow without renames:
 * 1. Primitives (the paint tins) are a colour family plus a lightness step
 *    from 50 (lightest) to 950 (darkest): `sage-500`, `orange-700`. A new
 *    shade slots into the scale. Reuse an existing tin rather than adding a
 *    duplicate hex.
 * 2. Roles are named by their job, never by how they look: `background`,
 *    `accent`, `action`. Text or icons on a role colour use the same name
 *    plus `-foreground`. Only roles are offered to components.
 * 3. From M3, components get their own tokens that point at roles
 *    (e.g. button background -> `action`), so one component can change
 *    without affecting everything else that uses the role.
 */

/* ------------------------------------------------------------------ */
/* Colour                                                             */
/* ------------------------------------------------------------------ */

/**
 * Primitives: the paint tins, named by what they are. Taken from Jono's
 * palette (app/globals.css before M2). Components never use these
 * directly; they use the roles below.
 */
export const primitives = {
  "cream-50": "#FEFDFB",
  "cream-100": "#FCFBF8",
  "cream-200": "#FAF6F0",
  "cream-300": "#F4EFE7",
  "cream-400": "#F0EAE0",
  "cream-500": "#EAE5DC",
  "sand-500": "#D2C9BC",
  "sand-600": "#C3BBAC",
  "peach-200": "#F9E2C7",
  "gold-400": "#EAB475",
  "orange-400": "#EE8649",
  "orange-500": "#DA5E1B",
  "orange-700": "#AC4A15",
  "sage-500": "#647C73",
  "slate-600": "#465857",
  "green-600": "#183E3D",
  "green-700": "#344B4A",
  "green-750": "#223433",
  "green-780": "#213634",
  "green-800": "#1A2D2C",
  "green-850": "#142424",
  "green-900": "#122121",
  "green-950": "#0D1C1B",
  /** Lightened a hair from #E45353 (14 Dec 2026) to stay AA on the lighter dark-mode page. */
  "red-400": "#E65A5A",
  "red-600": "#CA2121",
  /** Only for marks laid over examples, never the site itself (Ellie, 16 Dec 2026). */
  "pink-400": "#FF2DB0",
  "pink-600": "#E6007E",
} as const;

export type Primitive = keyof typeof primitives;

/**
 * Roles: the jobs colours do, named by purpose. Each role points at a
 * primitive in light mode and in dark mode. "foreground" means the text
 * colour used on top of the matching background.
 */
export const colorRoles = {
  /**
   * The page. Dark mode was green-950; lightened a touch to green-900
   * (Ellie, 14 Dec 2026) so shadows show better.
   */
  background: { light: "cream-200", dark: "green-900" },
  foreground: { light: "green-900", dark: "cream-300" },
  surface: { light: "cream-100", dark: "green-850" },
  /** Tiles and cards that lift off the page (lighter in dark mode). */
  "surface-raised": { light: "cream-50", dark: "green-780" },
  "surface-subtle": { light: "cream-400", dark: "green-750" },
  card: { light: "cream-100", dark: "green-850" },
  "card-foreground": { light: "green-900", dark: "cream-300" },
  popover: { light: "cream-100", dark: "green-850" },
  "popover-foreground": { light: "green-900", dark: "cream-300" },
  primary: { light: "green-600", dark: "gold-400" },
  "primary-foreground": { light: "cream-200", dark: "green-950" },
  secondary: { light: "peach-200", dark: "green-750" },
  "secondary-foreground": { light: "green-900", dark: "cream-300" },
  muted: { light: "cream-500", dark: "green-750" },
  "muted-foreground": { light: "slate-600", dark: "sand-600" },
  /** Bright orange: large text, icons and decoration only in light mode. */
  accent: { light: "orange-500", dark: "orange-400" },
  "accent-foreground": { light: "green-950", dark: "green-950" },
  /** Darker orange for small text and orange buttons (decided 3 Dec 2026). */
  "accent-strong": { light: "orange-700", dark: "orange-400" },
  "accent-strong-foreground": { light: "cream-200", dark: "green-950" },
  /**
   * Icon-only action buttons: back to top, the play buttons on
   * /design-system and the light/dark switch's knob. Orange with a white
   * icon in light mode; white with a dark green icon in dark mode (Ellie,
   * 11 and 14 Dec 2026). The icon passes 3:1 in both modes, but white
   * *text* on the light-mode orange would not pass 4.5:1, so use this for
   * icon buttons only; buttons with words use `accent-strong`.
   */
  action: { light: "orange-500", dark: "cream-50" },
  "action-foreground": { light: "cream-50", dark: "green-600" },
  /**
   * The first word of the logo and the favicon (Ellie's logo files, 4 Dec
   * 2026: dark green in light mode, white in dark mode).
   */
  brand: { light: "green-600", dark: "cream-50" },
  destructive: { light: "red-600", dark: "red-400" },
  "destructive-foreground": { light: "cream-200", dark: "green-950" },
  /** Decorative lines and card edges (not for form fields). */
  border: { light: "sand-500", dark: "green-700" },
  input: { light: "sand-500", dark: "green-700" },
  /**
   * A panel that stands apart from the page: darker than the page in
   * light mode, lighter in dark mode (Ellie's About this site nav, 11 Dec
   * 2026). Its contents use the dark-mode colours in both modes (the
   * `dark` class on them), so text on it is always light. Dark mode uses
   * green-750, not the lighter green-700, so orange text passes on it.
   */
  "surface-contrast": { light: "green-900", dark: "green-750" },
  /**
   * A full-width band that sets a section apart, e.g. Contact (Ellie,
   * 14 Dec 2026): the logo green in light mode, the same dark green as
   * `surface-contrast` in dark mode. Unlike `surface-contrast`, its
   * contents keep their own mode's colours (the buttons on it differ by
   * mode), so things on it use the `band-*` roles.
   */
  "surface-band": { light: "green-600", dark: "green-750" },
  /**
   * Washed over the page at the `tint` opacity for a very light green,
   * e.g. the states table's type column (Ellie, 15 Dec 2026).
   */
  tint: { light: "sage-500", dark: "sage-500" },
  /**
   * Outlined buttons on the band (Ellie, 14 Dec 2026): the lighter orange
   * in light mode, white in dark mode. Filled on hover, with the logo
   * green icon (`band-action-foreground`).
   */
  "band-action": { light: "orange-400", dark: "cream-50" },
  "band-action-foreground": { light: "green-600", dark: "green-600" },
  /**
   * The fingerprint over design system examples, showing a finger on the
   * screen (Ellie, 16 Dec 2026). Deliberately unlike every other colour,
   * so it can't pass for part of the design. Never use it on the site.
   */
  "press-marker": { light: "pink-600", dark: "pink-400" },
  /** The outlined one for a quick tap: brighter, as it's mostly on tooltips. */
  "press-marker-outline": { light: "pink-400", dark: "pink-400" },
  /** Keyboard focus outline. */
  ring: { light: "orange-500", dark: "gold-400" },
} as const satisfies Record<string, { light: Primitive; dark: Primitive }>;

export type ColorRole = keyof typeof colorRoles;

/**
 * Component colour tokens (naming rule 3): each points at a role, so one
 * component can change colour without touching everything else that uses
 * the role. Used like roles, e.g. `bg-nav-indicator`.
 */
export const componentColors = {
  /** The vertical line beside nav tabs and drawer items. */
  "nav-indicator": "accent",
  /** The eyebrow text style ("CASE STUDY 02"). */
  eyebrow: "accent-strong",
  /**
   * The highlighted eyebrow (Ellie's Figma, 15 Dec 2026): an orange
   * block, with light text in light mode and dark text in dark mode. Optional for now, on the design system's topic titles;
   * Ellie decides at the end whether it goes everywhere.
   */
  "eyebrow-highlight": "accent-strong",
  "eyebrow-highlight-foreground": "accent-strong-foreground",
  /** The logo (Ellie's files, 4 Dec 2026): "ellie" in brand, "earle" orange. */
  logo: "brand",
  "logo-accent": "accent",
  /** The band at the bottom of every page (live site: a pale grey band). */
  footer: "surface-subtle",
  "footer-foreground": "muted-foreground",
  /**
   * The light/dark switch (Ellie's design, 11 Dec 2026): a knob carrying a
   * sun or moon, on a faint track in the text colour.
   */
  "mode-switch-thumb": "action",
  "mode-switch-thumb-foreground": "action-foreground",
  "mode-switch-track": "foreground",
  /** The small hover label ("Switch to dark mode"). */
  tooltip: "foreground",
  "tooltip-foreground": "background",
  /**
   * The About this site navigation: a sidebar on tablet and desktop, a
   * bar with a drop-down menu on phones (Ellie, 11 Dec 2026).
   */
  "section-nav": "surface-contrast",
  /**
   * The contact band and its outlined buttons (LinkedIn, phone, email;
   * Ellie, 14 Dec 2026).
   */
  "contact-band": "surface-band",
  "contact-button": "band-action",
  "contact-button-foreground": "band-action-foreground",
  /**
   * Clickable cards: the faint edge that appears only while a card is
   * pressed, to set it apart from the page (Ellie, 14 Dec 2026).
   */
  "card-pressed-outline": "surface-subtle",
} as const satisfies Record<string, ColorRole>;

/** Component sizes in px. Used as `w-<name>` classes. */
export const componentSizes = {
  /** Width of the bar beside the current nav tab (same as the live site). */
  "nav-indicator": 3,
  /** Width of the tablet menu drawer that slides in from the left (Ellie, 4 Dec 2026). */
  "nav-drawer": 320,
  /**
   * The light/dark switch's track (Ellie's design, 11 Dec 2026). The knob
   * is 24px (spacing 6) and travels the track minus its own width.
   */
  "mode-switch": 44,
  /**
   * Large action buttons, e.g. back to top (Ellie, 14 Dec 2026): 46px
   * across, with the 20px (medium) arrow centred.
   */
  "action-large": 46,
  /**
   * Back to top on phones (Ellie, 15 Dec 2026: 46px looked too small).
   * 56px with the 24px (large) arrow: the same arrow-to-button ratio as
   * 46 and 20 (about 2.3).
   */
  "action-xlarge": 56,
} as const;

/**
 * Text and background pairings that appear on the site, with the WCAG AA
 * minimum each must meet: "text" 4.5, "large-text" 3 (24px+, or 18.66px+
 * bold), "ui" 3 (icons, focus outlines, button edges). A unit test fails
 * the build if any pairing drops below its minimum in either mode, and the
 * design system shows every ratio.
 * `textMode: "dark"` is for text on `surface-contrast`, which always uses
 * its dark-mode colour (the panel's contents are in dark mode).
 */
export const contrastPairs: ReadonlyArray<{
  text: ColorRole;
  on: ColorRole;
  minimum: "text" | "large-text" | "ui";
  textMode?: "dark";
}> = [
  { text: "foreground", on: "background", minimum: "text" },
  { text: "foreground", on: "surface", minimum: "text" },
  { text: "foreground", on: "surface-subtle", minimum: "text" },
  { text: "foreground", on: "surface-raised", minimum: "text" },
  { text: "muted-foreground", on: "surface-raised", minimum: "text" },
  { text: "card-foreground", on: "card", minimum: "text" },
  { text: "muted-foreground", on: "background", minimum: "text" },
  { text: "muted-foreground", on: "surface", minimum: "text" },
  { text: "muted-foreground", on: "surface-subtle", minimum: "text" },
  { text: "primary", on: "background", minimum: "text" },
  { text: "primary-foreground", on: "primary", minimum: "text" },
  { text: "secondary-foreground", on: "secondary", minimum: "text" },
  { text: "accent-strong", on: "background", minimum: "text" },
  { text: "accent-strong", on: "surface", minimum: "text" },
  { text: "accent-strong", on: "surface-subtle", minimum: "text" },
  { text: "accent-strong-foreground", on: "accent-strong", minimum: "text" },
  { text: "destructive", on: "background", minimum: "text" },
  { text: "accent", on: "background", minimum: "large-text" },
  { text: "accent", on: "surface", minimum: "large-text" },
  { text: "accent-foreground", on: "accent", minimum: "text" },
  { text: "ring", on: "background", minimum: "ui" },
  { text: "brand", on: "background", minimum: "text" },
  { text: "action-foreground", on: "action", minimum: "ui" },
  /** The secondary button, filled (hover, focus and pressed). */
  { text: "action-foreground", on: "brand", minimum: "text" },
  /** The light/dark switch: its icon on the knob, and the knob on the page. */
  { text: "action", on: "background", minimum: "ui" },
  /** The About this site nav: current page, other items, current section, orange line and icons. */
  { text: "foreground", on: "surface-contrast", minimum: "text", textMode: "dark" },
  {
    text: "muted-foreground",
    on: "surface-contrast",
    minimum: "text",
    textMode: "dark",
  },
  { text: "accent-strong", on: "surface-contrast", minimum: "text", textMode: "dark" },
  { text: "accent", on: "surface-contrast", minimum: "ui", textMode: "dark" },
  { text: "ring", on: "surface-contrast", minimum: "ui", textMode: "dark" },
  /** The contact band: outlined buttons at rest, their icon when filled, and the focus ring. */
  { text: "band-action", on: "surface-band", minimum: "ui" },
  { text: "band-action-foreground", on: "band-action", minimum: "ui" },
  { text: "ring", on: "surface-band", minimum: "ui" },
];

/* ------------------------------------------------------------------ */
/* Breakpoints and layout                                             */
/* ------------------------------------------------------------------ */

/** Phone is the base (up to 990px); these are where larger layouts start. */
export const breakpoints = {
  tablet: 991,
  desktop: 1200,
} as const;

type Breakpoint = "phone" | keyof typeof breakpoints;

/** Maximum widths, in px. Same as the live site. */
export const widths = {
  content: 996,
  page: 1600,
} as const;

/**
 * The layout grid, in px:
 * - `gutter`: space between the content and the screen edge.
 * - `columns`: how many columns the content area is split into.
 * - `gap`: space between columns.
 * Content never gets wider than `widths.content`; on wide screens the
 * extra space goes into the gutters.
 */
export const layoutGrid = {
  gutter: { phone: 20, tablet: 32, desktop: 64 },
  columns: { phone: 4, tablet: 8, desktop: 12 },
  gap: { phone: 16, tablet: 24, desktop: 24 },
} as const;

/* ------------------------------------------------------------------ */
/* Type                                                               */
/* ------------------------------------------------------------------ */

export const fontFamilies = {
  /**
   * Accent font for headings: display, heading-1, and (trial, Ellie 4 Dec
   * 2026) heading-2 and heading-3, to break up the sameness of the page.
   */
  title: '"Newsreader Variable", Georgia, serif',
  /** Everything else: body, nav, labels, buttons, smaller headings. */
  body: '"Plus Jakarta Sans Variable", Arial, sans-serif',
} as const;

export const fontWeights = {
  /** Supporting text that sits under a heading (Ellie, 15 Dec 2026). */
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  bold: 700,
} as const;

/** Letter spacing. `wide` is for uppercase labels like "CASE STUDY 03". */
export const letterSpacing = {
  tight: "-0.02em",
  normal: "0em",
  wide: "0.04em",
} as const;

type TypeStep = {
  /** Font size in px at each breakpoint. */
  size: Record<Breakpoint, number>;
  /** Line height as a multiple of the font size. */
  lineHeight: number;
  font: keyof typeof fontFamilies;
  weight: keyof typeof fontWeights;
  tracking: keyof typeof letterSpacing;
  /** Set for styles that are always in capitals (the eyebrow). */
  uppercase?: boolean;
};

/** The type scale: like Figma text styles. Used as `type-<name>` classes. */
export const typeScale = {
  display: {
    size: { phone: 30, tablet: 36, desktop: 42 },
    lineHeight: 1.3,
    font: "title",
    weight: "medium",
    tracking: "tight",
  },
  "heading-1": {
    size: { phone: 28, tablet: 32, desktop: 40 },
    lineHeight: 1.25,
    font: "title",
    weight: "medium",
    tracking: "tight",
  },
  "heading-2": {
    size: { phone: 24, tablet: 26, desktop: 30 },
    lineHeight: 1.3,
    font: "title",
    weight: "medium",
    tracking: "tight",
  },
  "heading-3": {
    size: { phone: 20, tablet: 22, desktop: 24 },
    lineHeight: 1.35,
    font: "title",
    weight: "medium",
    tracking: "normal",
  },
  "body-large": {
    size: { phone: 18, tablet: 20, desktop: 20 },
    lineHeight: 1.5,
    font: "body",
    weight: "regular",
    tracking: "normal",
  },
  body: {
    size: { phone: 16, tablet: 18, desktop: 18 },
    lineHeight: 1.5,
    font: "body",
    weight: "regular",
    tracking: "normal",
  },
  /**
   * Supporting descriptions, a step down from body-large callouts: the
   * same size on every screen, light weight (Ellie, 15 Dec 2026; the
   * design system's topic descriptions).
   */
  "body-small": {
    size: { phone: 16, tablet: 16, desktop: 16 },
    lineHeight: 1.5,
    font: "body",
    weight: "light",
    tracking: "normal",
  },
  small: {
    size: { phone: 14, tablet: 14, desktop: 14 },
    lineHeight: 1.5,
    font: "body",
    weight: "regular",
    tracking: "normal",
  },
  /** Occasional use only; not for essential reading (decided 3 Dec 2026). */
  "x-small": {
    size: { phone: 12, tablet: 12, desktop: 12 },
    lineHeight: 1.5,
    font: "body",
    weight: "regular",
    tracking: "normal",
  },
  /**
   * Eyebrow: a small capitals label above a title that names what kind of
   * thing it is, like "CASE STUDY 02" on the live site (Ellie, 4 Dec
   * 2026). Use sparingly and deliberately: at most one per page section,
   * only when it adds information the title doesn't. Scattered everywhere
   * it reads as template filler. Pair with the `text-eyebrow` colour.
   */
  eyebrow: {
    size: { phone: 14, tablet: 14, desktop: 16 },
    lineHeight: 1.4,
    font: "body",
    weight: "semibold",
    tracking: "wide",
    uppercase: true,
  },
} as const satisfies Record<string, TypeStep>;

/* ------------------------------------------------------------------ */
/* Spacing, radius, shadow                                            */
/* ------------------------------------------------------------------ */

/** Spacing scale on a 4px grid. Key = Tailwind name, value = px. */
export const spacing = {
  "0": 0,
  "1": 4,
  "2": 8,
  "3": 12,
  "4": 16,
  "5": 20,
  "6": 24,
  "8": 32,
  "10": 40,
  "12": 48,
  "16": 64,
  "20": 80,
  "24": 96,
} as const;

/**
 * State layers: a see-through overlay laid over a component's own colour
 * to show interaction, instead of a separate colour for every hover state
 * (the same idea as Material Design's state layers). One overlay works on
 * any background colour, in light and dark mode. Add the `state-layer`
 * class to a component; the overlay fades in on hover. Opacity is 0 to 1.
 */
export const stateLayers = {
  /** Slightly darker on hover (Ellie, 3 Dec 2026: 6%). */
  hover: { color: [0, 0, 0], opacity: 0.06 },
  /** Darker again, only while pressed (Ellie, 16 Dec 2026). */
  pressed: { color: [0, 0, 0], opacity: 0.14 },
} as const;

/**
 * Hover for quiet things with no fill of their own (quiet buttons, nav
 * icon buttons), per mode (Ellie, 14 Dec 2026): a darker pill in light
 * mode, a lighter one in dark mode, where black wouldn't show. White at
 * 8%: at 16% the orange "VIEW CASE STUDY" words would fail contrast on
 * the pill. Used with the `state-layer-quiet` class.
 */
export const quietStateLayer = {
  hover: {
    light: { color: [0, 0, 0], opacity: 0.06 },
    dark: { color: [255, 255, 255], opacity: 0.08 },
  },
  /** Only while pressed (Ellie, 16 Dec 2026). */
  pressed: {
    light: { color: [0, 0, 0], opacity: 0.12 },
    dark: { color: [255, 255, 255], opacity: 0.14 },
  },
} as const;

/** Opacity for set states, 0 to 1. Used as `opacity-<name>` classes. */
export const opacity = {
  /** Controls that can't be used right now (e.g. play while playing). */
  disabled: 0.16,
  /**
   * The nav's vertical line on hover, at half height. Ellie, 4 Dec 2026:
   * first 80%, then "a further 30% fainter" so it shows the action has a
   * consequence without distracting. It fades to full as it grows to full
   * height on click.
   */
  "indicator-hover": 0.5,
  /** The light/dark switch's track (Ellie's design, 11 Dec 2026). */
  track: 0.16,
  /**
   * A copy tooltip waiting to be clicked; full strength while the mouse is
   * on it, so it shows a click will do something (Ellie, 15 Dec 2026).
   */
  "tooltip-rest": 0.8,
  /** How strong the `tint` colour is over the page (Ellie, 15 Dec 2026). */
  tint: 0.1,
} as const;

/**
 * Opacities that differ between light and dark mode, 0 to 1. Used as
 * `opacity-<name>` classes, like `opacity` above.
 */
export const modeOpacity = {
  /**
   * Icon-only action buttons at rest (Ellie, 14 Dec 2026): solid in light
   * mode, 80% in dark mode, so the white button doesn't glare. Full on
   * hover, keyboard focus and click.
   */
  "action-rest": { light: 1, dark: 0.8 },
} as const;

/**
 * Icon sizes in px (height and width). Change one here and every icon of
 * that size follows. Used as `size-icon-<name>` classes.
 */
export const iconSize = {
  /** In line with x-small text, e.g. the copy icon in a copy tooltip. */
  "x-small": 12,
  small: 14,
  /**
   * Nav icons (menu, close, light/dark switch, the WORK chevron) and the
   * back-to-top arrow from tablet width up.
   */
  medium: 20,
  /** The back-to-top arrow on phones (Ellie, 15 Dec 2026). */
  large: 24,
} as const;

/**
 * Frosted glass (Ellie, 3 Dec 2026: she loves the header's blur). A
 * see-through version of the page colour with the content behind it
 * blurred. `opacity` is how solid the tint is (0 to 1); `blur` is in px.
 * Used as the `glass` class (the nav bar now, tiles later in M3).
 * Text contrast is tested against the worst case: the darkest (light
 * mode) or lightest (dark mode) colour on the site showing through.
 */
export const glass = {
  opacity: 0.8,
  /**
   * Denser tint for every menu drawer: orange (accent-strong) text in the
   * phone and tablet menus needs it to stay AA (4.5:1). While a menu is
   * open the nav bar fades to it too, so bar and drawer look like one
   * sheet of glass (Ellie, 8 Dec 2026).
   */
  denseOpacity: 0.94,
  blur: 16,
} as const;

/**
 * Border widths in px (Ellie, 14 Dec 2026). `thin` is every divider and
 * edge on the site (the plain `border` class); `strong` is the outline of
 * the outlined contact buttons. Kept in px, not rem: hairlines stay
 * crisp whatever the visitor's text size.
 */
export const borderWidth = {
  thin: 1,
  strong: 2,
} as const;

/** Corner radius in px. `round` makes circles and pill shapes. */
export const radius = {
  none: 0,
  small: 10,
  medium: 20,
  large: 30,
  round: 9999,
} as const;

/**
 * Shadows: three heights above the page. Light mode is tinted with the
 * dark green (18 33 33) so it sits naturally on cream. Dark mode keeps
 * the same shapes in a much darker, more solid black, so every shadow
 * (resting and pressed) still shows on the dark page (Ellie, 14 Dec 2026).
 */
export const shadows = {
  low: {
    light: "0 1px 2px rgb(18 33 33 / 0.06), 0 2px 8px rgb(18 33 33 / 0.06)",
    dark: "0 1px 2px rgb(0 0 0 / 0.35), 0 2px 8px rgb(0 0 0 / 0.35)",
  },
  medium: {
    light:
      "0 1px 2px rgb(18 33 33 / 0.06), 0 4px 8px -2px rgb(18 33 33 / 0.08), 0 12px 24px -6px rgb(18 33 33 / 0.12)",
    dark: "0 1px 2px rgb(0 0 0 / 0.35), 0 4px 8px -2px rgb(0 0 0 / 0.4), 0 12px 24px -6px rgb(0 0 0 / 0.5)",
  },
  /**
   * Component token: buttons on hover (Ellie, 3 Dec 2026). Sits closer to
   * the button than `low` and is a little darker and crisper, so the
   * button pops slightly. Used as `hover:shadow-button-hover`.
   */
  "button-hover": {
    light: "0 1px 2px rgb(18 33 33 / 0.14), 0 2px 4px -1px rgb(18 33 33 / 0.12)",
    dark: "0 1px 2px rgb(0 0 0 / 0.55), 0 2px 4px -1px rgb(0 0 0 / 0.5)",
  },
  /**
   * Component token: buttons and other clickable things with a shadow,
   * while pressed (click or tap; Ellie, 14 Dec 2026). Pulled in closer
   * and darker than `button-hover`, so it looks pushed down.
   */
  pressed: {
    light: "0 1px 1px rgb(18 33 33 / 0.24)",
    dark: "0 1px 1px rgb(0 0 0 / 0.75)",
  },
  high: {
    light:
      "0 2px 4px rgb(18 33 33 / 0.06), 0 8px 16px -4px rgb(18 33 33 / 0.1), 0 24px 48px -12px rgb(18 33 33 / 0.18)",
    dark: "0 2px 4px rgb(0 0 0 / 0.35), 0 8px 16px -4px rgb(0 0 0 / 0.45), 0 24px 48px -12px rgb(0 0 0 / 0.55)",
  },
} as const;

/* ------------------------------------------------------------------ */
/* Motion                                                             */
/* ------------------------------------------------------------------ */

/**
 * All motion settings. Change a value here and every animation that uses
 * it changes. The design system has replay buttons to compare.
 * Durations are in milliseconds, distances in px.
 */
export const motion = {
  /** General durations: hovers, colour changes, small transitions. */
  duration: {
    fast: 200,
    base: 400,
    slow: 600,
  },
  /**
   * How long a short message stays before fading, e.g. "Copied to
   * clipboard" on the contact buttons (Ellie, 15 Dec 2026).
   */
  linger: 1500,
  /**
   * Copy tooltips (Ellie, 15 Dec 2026): the clickable label under a contact
   * button. `hover` is how long a mouse rests on the button before the
   * tooltip shows; `hold` is how long a finger holds it (a little longer, so
   * a tap never opens it by accident); `stay` is how long the tooltip waits
   * to be clicked after the mouse or finger leaves.
   */
  tooltip: { hover: 600, hold: 800, stay: 3000 },
  /** Speed curves, as CSS cubic-bezier values. */
  easing: {
    /** Starts quickly, settles gently. Entrances. */
    out: [0, 0, 0.24, 1],
    /** Gentle at both ends. Hover colour changes. */
    "in-out": [0.45, 0, 0.55, 1],
  },
  /** Delay between items in a group (e.g. cards appearing in sequence). */
  stagger: 150,
  /**
   * The named animations. Each has its own settings so it can be tuned on
   * its own (Ellie's review, 3 Dec 2026).
   */
  patterns: {
    /** Fades in. */
    "fade-in": { duration: 550, easing: "out" },
    /**
     * Flips up into place around its middle (like a sign turning), with a
     * gentle spring. `spring.duration` is roughly how long it takes to look
     * settled, in seconds; `bounce` is 0 (none) to 1 (very bouncy).
     */
    "flip-up": {
      spring: { duration: 0.6, bounce: 0.2 },
      angle: 40,
      perspective: 1200,
    },
    /** Drops in from above. */
    "slide-down": { duration: 400, easing: "out", distance: 120 },
    /** Slides in from the side. */
    "slide-in": { duration: 600, easing: "out", distance: 240 },
    /**
     * Menu drawers (e.g. the WORK dropdown). The drawer slides down from
     * behind the nav while invisible; the fade only starts once it's
     * `fadeStart` of the way through (0.5 = halfway), so it barely shows
     * over the nav text.
     */
    dropdown: {
      duration: 400,
      easing: "out",
      distance: 48,
      fadeStart: 0.3,
      /**
       * Desktop: how long the mouse rests on WORK before the drawer slides
       * out. The chevron flips straight away (Ellie, 8 Dec 2026).
       */
      hoverDelay: 150,
    },
    /**
     * The phone and tablet menu drawer (Ellie, 8 Dec 2026): slower than
     * the dropdown, and it travels its full height (phone, dropping from
     * behind the bar) or width (tablet, from the left), visible all the
     * way, so you see it move both ways. Opening, it fades in quickly
     * while moving; closing, the fade takes the first `1 - fadeStart` of
     * the time.
     */
    drawer: { duration: 550, easing: "out", fadeStart: 0.3 },
    /**
     * Floating buttons that come and go, like back-to-top: rises from
     * below the screen edge as it fades in, and sinks back when hidden
     * (live site: slides up about 120px).
     */
    rise: { duration: 400, easing: "out", distance: 120 },
    /**
     * The light/dark switch (Ellie, 11 Dec 2026): two steps, not all at
     * once. The knob slides across straight away (`duration`, settling
     * gently) while its icon fades from sun to moon or back, colours
     * unchanged; after a short beat (`pause`) the whole page, knob
     * included, cross-fades to the other colours (`fade`).
     */
    "mode-switch": { duration: 150, easing: "out", pause: 40, fade: 200 },
    /**
     * Press (Ellie, 14 Dec 2026; every button, tooltip and clickable card
     * since 16 Dec): it shrinks to 95% while pressed, on top of the
     * pressed shadow and the darker `pressed` state layer. They snap
     * down at once and ease back over `duration` when let go. Used with
     * the `press-shrink` class.
     */
    press: { scale: 0.95, duration: 200, easing: "out" },
  },
} as const;
