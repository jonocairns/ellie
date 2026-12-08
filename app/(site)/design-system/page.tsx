import type { CSSProperties, ReactNode } from "react";

import { FooterDemo } from "@/components/design-system/footer-demo";
import { LayoutGridDemo } from "@/components/design-system/layout-grid-demo";
import { MotionDemo } from "@/components/design-system/motion-demo";
import { NavDemo } from "@/components/design-system/nav-demo";
import { pageMetadata } from "@/lib/metadata";
import { contrastMinimums, contrastRatio, roleHex, springCurve } from "@/tokens/build";
import {
  breakpoints,
  type ColorRole,
  colorRoles,
  contrastPairs,
  fontFamilies,
  layoutGrid,
  motion,
  radius,
  shadows,
  spacing,
  typeScale,
  widths,
} from "@/tokens/tokens";

/**
 * The design system: every design token and component, in light and dark
 * mode. Linked from the footer (Ellie, 8 Dec 2026). Still hidden from
 * search engines and left out of the sitemap until launch (M7).
 */
export const metadata = pageMetadata({
  title: "Design system | Ellie Earle",
  description: "The design tokens and components behind earle.co.nz.",
  path: "/design-system",
  noIndex: true,
});

const modes = ["light", "dark"] as const;
const roles = Object.keys(colorRoles) as ColorRole[];

function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="grid gap-6 border-border border-t py-12">
      <div className="grid max-w-content gap-2">
        <h2 className="type-heading-2" id={id}>
          {title}
        </h2>
        <p className="type-body text-muted-foreground">{intro}</p>
      </div>
      {children}
    </section>
  );
}

function fontName(key: keyof typeof fontFamilies) {
  return fontFamilies[key].split(",")[0].replaceAll('"', "").replace(" Variable", "");
}

export default function StyleguidePage() {
  const { patterns } = motion;
  const flip = springCurve(patterns["flip-up"].spring);

  return (
    <div className="container py-12">
      <header className="grid max-w-content gap-4 pb-6">
        <h1 className="type-display">Design system</h1>
        {/* Placeholder intro: Ellie to write her own in the content pass. */}
        <p className="type-body-large text-muted-foreground">
          Every colour, text style, space, corner, shadow and animation this site is
          allowed to use, and the components built from them. Each value is defined
          once; change it there and it changes everywhere, including here.
        </p>
      </header>

      <Section
        id="colour"
        intro="Role colours, named by their job. Each role points at a different paint tin in light and dark mode."
        title="Colour"
      >
        <div className="grid gap-6 desktop:grid-cols-2">
          {modes.map((mode) => (
            <div
              className={`${mode} rounded-large border border-border bg-background p-6 text-foreground`}
              key={mode}
            >
              <p className="type-heading-3 pb-4">
                {mode === "light" ? "Light mode" : "Dark mode"}
              </p>
              <ul className="grid gap-3 tablet:grid-cols-2">
                {roles.map((role) => (
                  <li className="flex items-center gap-3" key={role}>
                    <span
                      aria-hidden="true"
                      className="h-10 w-10 shrink-0 rounded-small border border-border"
                      style={{ background: `var(--color-${role})` }}
                    />
                    <span className="grid">
                      <span className="type-small font-semibold">{role}</span>
                      <span className="type-x-small text-muted-foreground">
                        {roleHex(role, mode)}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="contrast"
        intro={`Contrast ratio of every text and background pairing used on the site. WCAG AA asks for ${contrastMinimums.text} for normal text and ${contrastMinimums["large-text"]} for large text and interface parts. The build fails if any pairing drops below its minimum.`}
        title="Contrast"
      >
        <div className="overflow-x-auto">
          <table className="type-small w-full text-left">
            <thead>
              <tr className="border-border border-b">
                <th className="py-2 pr-4" scope="col">
                  Text
                </th>
                <th className="py-2 pr-4" scope="col">
                  On
                </th>
                <th className="py-2 pr-4" scope="col">
                  Needs
                </th>
                <th className="py-2 pr-4" scope="col">
                  Light
                </th>
                <th className="py-2 pr-4" scope="col">
                  Dark
                </th>
              </tr>
            </thead>
            <tbody>
              {contrastPairs.map((pair) => (
                <tr className="border-border border-b" key={`${pair.text}-${pair.on}`}>
                  <td className="py-2 pr-4">{pair.text}</td>
                  <td className="py-2 pr-4">{pair.on}</td>
                  <td className="py-2 pr-4">
                    {contrastMinimums[pair.minimum]} ({pair.minimum})
                  </td>
                  {modes.map((mode) => {
                    const ratio = contrastRatio(
                      roleHex(pair.text, mode),
                      roleHex(pair.on, mode),
                    );
                    const passes = ratio >= contrastMinimums[pair.minimum];
                    return (
                      <td className="py-2 pr-4" key={mode}>
                        <span
                          className={`${mode} inline-flex items-center gap-2 rounded-small px-2 py-1`}
                          style={{
                            background: `var(--color-${pair.on})`,
                            color: `var(--color-${pair.text})`,
                          }}
                        >
                          <span className="font-semibold">Aa</span>
                          <span>{ratio.toFixed(2)}</span>
                        </span>{" "}
                        <span className={passes ? "" : "font-bold text-destructive"}>
                          {passes ? "Pass" : "FAIL"}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        id="type"
        intro={`Text styles, like Figma text styles. Use them as type-<name> classes. ${fontName("title")} is the accent font for main headings; ${fontName("body")} is for everything else. Resize the window to see sizes change at each breakpoint.`}
        title="Type"
      >
        <div className="grid gap-8">
          {Object.entries(typeScale).map(([step, spec]) => (
            <div className="grid gap-2 border-border border-b pb-6" key={step}>
              <p className={`type-${step}`}>
                Making disconnected systems feel connected
              </p>
              <p className="type-small text-muted-foreground">
                <span className="font-semibold text-foreground">type-{step}</span> ·{" "}
                {fontName(spec.font)} {spec.weight} · phone {spec.size.phone}px · tablet{" "}
                {spec.size.tablet}px · desktop {spec.size.desktop}px · line height{" "}
                {spec.lineHeight} · letter spacing {spec.tracking}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="spacing"
        intro={`One spacing scale on a ${spacing["1"]}px grid, for every gap, margin and padding. Use the number in class names, e.g. gap-6 is ${spacing["6"]}px.`}
        title="Spacing"
      >
        <ul className="grid gap-3">
          {Object.entries(spacing).map(([key, px]) => (
            <li className="flex items-center gap-4" key={key}>
              <span className="type-small w-16 shrink-0 font-semibold">{key}</span>
              <span className="type-small w-16 shrink-0 text-muted-foreground">
                {px}px
              </span>
              <span
                aria-hidden="true"
                className="h-4 rounded-small bg-accent"
                style={{ width: `var(--space-${key})` }}
              />
            </li>
          ))}
        </ul>
        <div className="grid max-w-content gap-2 pt-6">
          <h3 className="type-heading-3">Layout grid</h3>
          <p className="type-body text-muted-foreground">
            Pages sit on a column grid: {layoutGrid.columns.phone} columns on phones,{" "}
            {layoutGrid.columns.tablet} on tablets and {layoutGrid.columns.desktop} on
            desktops. Content snaps to whole columns, which keeps layouts lined up at
            every size. Use the layout-grid class, and col-span-* on what&apos;s inside
            it.
          </p>
        </div>
        <LayoutGridDemo />
      </Section>

      <Section
        id="radius"
        intro="Corner radius: small, medium, large, and round for circles and pills."
        title="Corners"
      >
        <div className="flex flex-wrap gap-6">
          {Object.entries(radius).map(([key, px]) => (
            <div className="grid justify-items-center gap-2" key={key}>
              <span
                aria-hidden="true"
                className="h-24 w-24 border border-border bg-secondary"
                style={{ borderRadius: `var(--radius-${key})` }}
              />
              <span className="type-small font-semibold">{key}</span>
              <span className="type-x-small text-muted-foreground">
                {key === "round" ? "circle / pill" : `${px}px`}
              </span>
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="shadow"
        intro="Three heights above the page. The tiles use surface-raised, which is lighter in dark mode, so they lift off the page by colour as well as shadow."
        title="Shadows"
      >
        <div className="grid gap-6 desktop:grid-cols-2">
          {modes.map((mode) => (
            <div
              className={`${mode} grid gap-6 rounded-large bg-background p-8 tablet:grid-cols-3`}
              key={mode}
            >
              {Object.keys(shadows).map((key) => (
                <div
                  className="grid h-24 place-items-center rounded-medium bg-surface-raised text-foreground"
                  key={key}
                  style={{ boxShadow: `var(--shadow-${key})` } as CSSProperties}
                >
                  <span className="type-small font-semibold">{key}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section
        id="layout"
        intro="Phone is the base layout; tablet and desktop layouts start at these widths. Same as the live site."
        title="Breakpoints and widths"
      >
        <dl className="type-body grid max-w-content gap-2 tablet:grid-cols-2">
          <dt className="font-semibold">Phone</dt>
          <dd>
            up to {breakpoints.tablet - 1}px · gutter {layoutGrid.gutter.phone}px ·{" "}
            {layoutGrid.columns.phone} columns
          </dd>
          <dt className="font-semibold">Tablet</dt>
          <dd>
            {breakpoints.tablet}px and up · gutter {layoutGrid.gutter.tablet}px ·{" "}
            {layoutGrid.columns.tablet} columns
          </dd>
          <dt className="font-semibold">Desktop</dt>
          <dd>
            {breakpoints.desktop}px and up · gutter {layoutGrid.gutter.desktop}px ·{" "}
            {layoutGrid.columns.desktop} columns
          </dd>
          <dt className="font-semibold">Content column</dt>
          <dd>up to {widths.content}px wide</dd>
          <dt className="font-semibold">Whole page</dt>
          <dd>up to {widths.page}px wide</dd>
        </dl>
      </Section>

      <Section
        id="motion"
        intro="Four entrance patterns and a menu dropdown, each with its own settings. Change a setting in tokens/tokens.ts and every animation using it follows. With reduced motion switched on in your device settings, each pattern becomes a quick fade."
        title="Motion"
      >
        <dl className="type-body grid max-w-content gap-2 tablet:grid-cols-2">
          <dt className="font-semibold">General durations (hovers)</dt>
          <dd>
            fast {motion.duration.fast}ms · base {motion.duration.base}ms · slow{" "}
            {motion.duration.slow}ms
          </dd>
          <dt className="font-semibold">Easing</dt>
          <dd>
            out ({motion.easing.out.join(", ")}) · in-out (
            {motion.easing["in-out"].join(", ")})
          </dd>
          <dt className="font-semibold">Stagger</dt>
          <dd>{motion.stagger}ms between items</dd>
          <dt className="font-semibold">fade-in</dt>
          <dd>
            {patterns["fade-in"].duration}ms, ease-{patterns["fade-in"].easing}
          </dd>
          <dt className="font-semibold">flip-up</dt>
          <dd>
            spring settling in about {patterns["flip-up"].spring.duration * 1000}ms,
            bounce {patterns["flip-up"].spring.bounce} (runs {flip.durationMs}ms in
            total) · tilt {patterns["flip-up"].angle}° around its middle
          </dd>
          <dt className="font-semibold">slide-down</dt>
          <dd>
            {patterns["slide-down"].duration}ms, ease-{patterns["slide-down"].easing},
            from {patterns["slide-down"].distance}px above
          </dd>
          <dt className="font-semibold">slide-in</dt>
          <dd>
            {patterns["slide-in"].duration}ms, ease-{patterns["slide-in"].easing}, from{" "}
            {patterns["slide-in"].distance}px to the side
          </dd>
          <dt className="font-semibold">dropdown</dt>
          <dd>
            {patterns.dropdown.duration}ms, ease-{patterns.dropdown.easing}, drops{" "}
            {patterns.dropdown.distance}px; fade starts{" "}
            {patterns.dropdown.fadeStart * 100}% of the way through
          </dd>
        </dl>
        <MotionDemo />
      </Section>

      <Section
        id="nav"
        intro="The bar at the top of every page. Below: every state in light and dark mode, then the real nav at three device widths, pretending you're on the Southern Cross case study. The previews are live: hover, click and tab through them."
        title="Navigation"
      >
        <NavDemo />
      </Section>

      <Section
        id="footer"
        intro="The band at the bottom of every page, and the button that floats in the corner once you've scrolled a screen down. The previews open at the bottom of a page: scroll up inside one to watch the button sink away, and click it to jump to the top."
        title="Footer and back to top"
      >
        <FooterDemo />
      </Section>
    </div>
  );
}
