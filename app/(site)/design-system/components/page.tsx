import { FooterDemo } from "@/components/design-system/footer-demo";
import { NavDemo } from "@/components/design-system/nav-demo";
import { PageHeader, Section, SubSection } from "@/components/design-system/section";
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
    <div className="container py-12">
      <PageHeader title="Component library">
        {/* Placeholder: Ellie to write this intro in the content pass. */}
        The building blocks of every page, from the smallest atoms to whole page
        templates, each shown in every state, in light and dark mode. The previews are
        live: hover, click and tab through them.
      </PageHeader>

      <Section
        id="atoms"
        intro="Placeholder: the smallest building blocks, such as buttons, links and icons. Coming next in this milestone."
        title="Atoms"
      />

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
