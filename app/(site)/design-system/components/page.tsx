import { ButtonDemo } from "@/components/design-system/button-demo";
import { ContactDemo } from "@/components/design-system/contact-demo";
import { FooterDemo } from "@/components/design-system/footer-demo";
import { ModeSwitchDemo } from "@/components/design-system/mode-switch-demo";
import { NavDemo } from "@/components/design-system/nav-demo";
import { Section, SubSection } from "@/components/design-system/section";
import { SelectDemo } from "@/components/design-system/select-demo";
import { TestimonialDemo } from "@/components/design-system/testimonial-demo";
import { WorkCardDemo } from "@/components/design-system/work-card-demo";
import { getContactDetails, getTestimonials } from "@/lib/content";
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

export default async function ComponentLibraryPage() {
  const [contactDetails, testimonials] = await Promise.all([
    getContactDetails(),
    getTestimonials(),
  ]);
  return (
    <div className="container pb-12">
      {/* The page name is in the nav (sidebar, or the phone bar), so the
          visible page starts with its first section (Ellie, 11 Dec 2026). */}
      <h1 className="sr-only">Component library</h1>

      <Section
        id="atoms"
        intro="The smallest building blocks, such as buttons, dropdowns and switches. More are coming in this milestone."
        title="Atoms"
      >
        <SubSection
          id="buttons"
          intro="Four kinds: primary for actions with words, action for icon-only buttons, quiet for buttons that sit in text or a bar, and outline for the contact buttons (shown under Molecules). Pick a state to see them all in it; at rest, try them."
          title="Buttons"
        >
          <ButtonDemo />
        </SubSection>
        <SubSection
          id="mode-switch"
          intro="Switches between light and dark mode, at the top right of every page. The knob shows the mode you're in; hovering or tabbing to it shows what a click will do. On a touch screen, hold it, let go, then tap the tip to switch."
          title="Light/dark switch"
        >
          <ModeSwitchDemo />
        </SubSection>
        <SubSection
          id="dropdown"
          intro="For forms and pickers, like the state pickers on this page: a label, then a small outlined box with the choice in orange. Click to open the list; arrow keys, Enter and Escape work too. The nav's WORK menu is a different thing (under Organisms)."
          title="Dropdown"
        >
          <SelectDemo />
        </SubSection>
      </Section>

      <Section
        id="molecules"
        intro="Small groups of atoms that work together, such as a card or a testimonial."
        title="Molecules"
      >
        <SubSection
          id="contact-buttons"
          intro="LinkedIn, phone and email on the contact band. Outlined at rest, they fill on hover, lift, and shrink a little when pressed. A click or tap opens the link. Rest on one (or hold it on a phone) and a tip with the detail appears underneath; it stays a few seconds, and clicking it copies the detail."
          title="Contact buttons"
        >
          <ContactDemo details={contactDetails} />
        </SubSection>
        <SubSection
          id="work-card"
          intro="One card per case study. The whole card is a link: frosted glass at rest, it lifts on hover, and when pressed it sinks, shrinks a little and shows a faint edge."
          title="Work card"
        >
          <WorkCardDemo />
        </SubSection>
        <SubSection
          id="testimonial"
          intro="Kind words from people I've worked with: the quote first, then who said it, on a frosted tile. Not a link, so it doesn't react to hover. Three columns on desktop, two on tablet, one on phone."
          title="Testimonial"
        >
          <TestimonialDemo sample={testimonials[0]} />
        </SubSection>
      </Section>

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
