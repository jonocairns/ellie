import type { CSSProperties } from "react";
import { LayoutGridDemo } from "@/components/design-system/layout-grid-demo";
import { ModePair, modes } from "@/components/design-system/mode-pair";
import { MotionDemo } from "@/components/design-system/motion-demo";
import { Section, SubSection } from "@/components/design-system/section";
import { TipDemo } from "@/components/design-system/tip-demo";
import { Eyebrow } from "@/components/eyebrow/eyebrow";
import { getContactDetails } from "@/lib/content";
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
 * Style guide, the first half of the design system: every design token,
 * in light and dark mode. Hidden from search engines until launch (M7).
 */
export const metadata = pageMetadata({
  title: "Style guide | Design system | Ellie Earle",
  description: "The design tokens behind earle.co.nz.",
  path: "/design-system/style-guide",
  noIndex: true,
});

const roles = Object.keys(colorRoles) as ColorRole[];

function fontName(key: keyof typeof fontFamilies) {
  return fontFamilies[key].split(",")[0].replaceAll('"', "").replace(" Variable", "");
}

/** Where each layout starts, and the widest content and page. */
function BreakpointList() {
  return (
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
  );
}

export default async function StyleGuidePage() {
  const contact = await getContactDetails();
  const { patterns } = motion;
  const flip = springCurve(patterns["flip-up"].spring);

  return (
    <div className="container pb-12">
      {/* The page name is in the nav (sidebar, or the phone bar), so the
          visible page starts with its first section (Ellie, 11 Dec 2026). */}
      <h1 className="sr-only">Style guide</h1>

      <Section id="colour" title="Colour and contrast">
        <SubSection
          id="colour-roles"
          intro="Role colours, named by their job. Each role points at a different paint tin in light and dark mode."
          title="Colour"
        >
          <ModePair>
            {(mode) => (
              <div
                className={`${mode} rounded-large border border-border bg-background p-6 pb-10 text-foreground`}
              >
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
            )}
          </ModePair>
        </SubSection>

        <SubSection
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
                  <tr
                    className="border-border border-b"
                    key={`${pair.text}-${pair.on}`}
                  >
                    <td className="py-2 pr-4">{pair.text}</td>
                    <td className="py-2 pr-4">{pair.on}</td>
                    <td className="py-2 pr-4">
                      {contrastMinimums[pair.minimum]} ({pair.minimum})
                    </td>
                    {modes.map((mode) => {
                      const ratio = contrastRatio(
                        roleHex(pair.text, pair.textMode ?? mode),
                        roleHex(pair.on, mode),
                      );
                      const passes = ratio >= contrastMinimums[pair.minimum];
                      return (
                        <td className="py-2 pr-4" key={mode}>
                          <span
                            className={`${mode} inline-flex items-center gap-2 rounded-small px-2 py-1`}
                            style={{
                              background: `var(--color-${pair.on})`,
                              color: roleHex(pair.text, pair.textMode ?? mode),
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
        </SubSection>
      </Section>

      <Section
        id="type"
        intro={`Text styles, each with its own size at each screen width. ${fontName("title")} is the accent font for headings; ${fontName("body")} is for everything else. Resize the window to see the sizes change.`}
        title="Typography"
      >
        <div className="grid gap-8">
          {Object.entries(typeScale).map(([step, spec]) => (
            <div className="grid gap-2 border-border border-b pb-6" key={step}>
              {step === "eyebrow" ? (
                // Both eyebrow styles, until Ellie picks one (15 Dec 2026).
                <div className="flex flex-wrap items-center gap-6">
                  <Eyebrow>Case study 02</Eyebrow>
                  <Eyebrow highlight>Case study 02</Eyebrow>
                </div>
              ) : (
                <p className={`type-${step}`}>
                  Making disconnected systems feel connected
                </p>
              )}
              <p className="type-small text-muted-foreground">
                <span className="font-semibold text-foreground">type-{step}</span> ·{" "}
                {fontName(spec.font)} {spec.weight} · phone {spec.size.phone}px · tablet{" "}
                {spec.size.tablet}px · desktop {spec.size.desktop}px · line height{" "}
                {spec.lineHeight} · letter spacing {spec.tracking}
                {step === "eyebrow"
                  ? " · plain, or highlighted on an orange block"
                  : ""}
              </p>
            </div>
          ))}
        </div>
      </Section>

      <Section id="space" title="Space and layout">
        <SubSection
          id="spacing"
          intro={`One spacing scale on a ${spacing["1"]}px grid, for every gap, margin and padding.`}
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
        </SubSection>

        <SubSection
          id="layout-grid"
          intro={`Pages sit on a column grid: ${layoutGrid.columns.phone} columns on phones, ${layoutGrid.columns.tablet} on tablets and ${layoutGrid.columns.desktop} on desktops. Content snaps to whole columns, which keeps layouts lined up at every size. Use the layout-grid class, and col-span-* on what's inside it.`}
          title="Layout grid"
        >
          <LayoutGridDemo />
        </SubSection>

        <SubSection
          id="layout"
          intro="Phone is the base layout; tablet and desktop layouts start at these widths."
          title="Breakpoints and widths"
        >
          <BreakpointList />
        </SubSection>
      </Section>

      <Section id="shape" title="Corners and shadows">
        <SubSection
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
        </SubSection>

        <SubSection
          id="shadow"
          intro="Three heights above the page, plus the hover and pressed shadows for clickable things. In dark mode, raised surfaces are also a little lighter, so they lift off the page by colour as well as shadow."
          title="Shadows"
        >
          <ModePair>
            {(mode) => (
              <div
                className={`${mode} grid gap-6 rounded-large bg-background p-8 tablet:grid-cols-3`}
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
            )}
          </ModePair>
        </SubSection>
      </Section>

      <Section
        id="motion"
        intro="Named animations, each with its own settings, so every animation of the same kind moves the same way. With reduced motion switched on in your device settings, each one becomes a quick fade."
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
          <dt className="font-semibold">dropdown (nav menus: try WORK in the nav)</dt>
          <dd>
            {patterns.dropdown.duration}ms, ease-{patterns.dropdown.easing}, drops{" "}
            {patterns.dropdown.distance}px; fade starts{" "}
            {patterns.dropdown.fadeStart * 100}% of the way through
          </dd>
        </dl>
        <MotionDemo />
      </Section>

      <Section
        id="behaviour"
        intro="Rules for how things respond, so the same kind of thing always behaves the same way."
        title="Behaviour"
      >
        <SubSection
          id="tips"
          intro="Every button whose look doesn't say what it does gets a tip that does. Rest on one, hold it, or Tab to it; then click or tap the tip, or the button."
          title="Tips"
        >
          <TipDemo linkedIn={contact.linkedIn} />
        </SubSection>
      </Section>
    </div>
  );
}
