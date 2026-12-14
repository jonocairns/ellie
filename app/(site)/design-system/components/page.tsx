import { ButtonDemo } from "@/components/design-system/button-demo";
import { FooterDemo } from "@/components/design-system/footer-demo";
import { ModeSwitchDemo } from "@/components/design-system/mode-switch-demo";
import { NavDemo } from "@/components/design-system/nav-demo";
import { Section, SubSection } from "@/components/design-system/section";
import { pageMetadata } from "@/lib/metadata";

/**
 * Component library, the second half of the design system (Ellie, 8 Dec
 * 2026), grouped the Atomic Design way: atoms, molecules, organisms and
 * templates. Each component in every state, light and dark, at phone,
 * tablet and desktop sizes. Hidden from search engines until launch (M7).
 * Empty groups hold placeholder text until their components are built.
 */
export const metadata = pageMetadata({
  title: "Component library | Design system | Ellie Earle",
  description: "The components behind earle.co.nz.",
  path: "/design-system/components",
  noIndex: true,
});

export default function ComponentLibraryPage() {
  return (
    <div className="container pb-12">
      {/* The page name is in the nav (sidebar, or the phone bar), so the
          visible page starts with its first section (Ellie, 11 Dec 2026). */}
      <h1 className="sr-only">Component library</h1>

      <Section
        id="atoms"
        intro="The smallest building blocks, such as buttons, links and icons. More are coming in this milestone."
        title="Atoms"
      >
        <SubSection
          id="buttons"
          intro="Three kinds: primary for actions with words, action for icon-only buttons, and quiet for buttons that sit in text or a bar. Each in every state."
          title="Buttons"
        >
          <ButtonDemo />
        </SubSection>
        <SubSection
          id="mode-switch"
          intro="Switches between light and dark mode, at the top right of every page. The knob shows the mode you're in; hovering or tabbing to it shows what a click will do."
          title="Light/dark switch"
        >
          <ModeSwitchDemo />
        </SubSection>
      </Section>

      <Section
        id="molecules"
        intro="Placeholder: small groups of atoms that work together, such as a card or a testimonial. Coming later in this milestone."
        title="Molecules"
      />

      <Section
        id="organisms"
        intro="Larger parts of a page made from molecules and atoms."
        title="Organisms"
      >
        <SubSection
          id="nav"
          intro="The bar at the top of every page. Every state in light and dark mode, then the real nav at three device widths, pretending you're on the Southern Cross case study."
          title="Navigation"
        >
          <NavDemo />
        </SubSection>
        <SubSection
          id="footer"
          intro="The band at the bottom of every page, and the button that floats in the corner once you've scrolled a screen down. The previews open at the bottom of a page: scroll up inside one to watch the button sink away, and click it to jump to the top."
          title="Footer and back to top"
        >
          <FooterDemo />
        </SubSection>
      </Section>

      <Section
        id="templates"
        intro="Placeholder: whole page layouts (home, case study, blog post) filled with sample content. Coming in the next milestone."
        title="Templates"
      />
    </div>
  );
}
