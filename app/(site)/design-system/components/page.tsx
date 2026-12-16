import {
  IconButtonDemo,
  LabelledButtonDemo,
} from "@/components/design-system/button-demo";
import { ContactDemo } from "@/components/design-system/contact-demo";
import { FooterDemo } from "@/components/design-system/footer-demo";
import { NavDemo } from "@/components/design-system/nav-demo";
import { PageTitle, Section, SubSection } from "@/components/design-system/section";
import { SelectDemo } from "@/components/design-system/select-demo";
import { TestimonialDemo } from "@/components/design-system/testimonial-demo";
import { TooltipRules } from "@/components/design-system/tooltip-rules";
import { WorkCardDemo } from "@/components/design-system/work-card-demo";
import { getContactDetails } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * Component library, the second half of the design system (Ellie, 8 Dec
 * 2026), grouped by what things are (buttons, form fields, cards,
 * navigation, page templates; Ellie, 15 Dec 2026). Each component in every
 * state (the states table), and its layout at any screen
 * size; every example has its own light/dark switch. Hidden from search engines until launch (M7).
 * An empty group holds placeholder text until its components are built.
 */
export const metadata = pageMetadata({
  title: "Component library | Design system | Ellie Earle",
  description: "The components behind earle.co.nz.",
  path: "/design-system/components",
  noIndex: true,
});

export default async function ComponentLibraryPage() {
  const contact = await getContactDetails();
  return (
    <div className="container pb-12">
      <PageTitle>Component library</PageTitle>

      <Section id="buttons" title="Buttons">
        <SubSection
          id="labelled-buttons"
          section="Buttons"
          intro="Buttons that say what they do in words. Primary is for the main action, secondary is the quieter of a pair, and quiet ones sit in a card or a bar."
          title="Labelled buttons"
        >
          <LabelledButtonDemo />
        </SubSection>
        <SubSection
          id="icon-buttons"
          section="Buttons"
          intro="Buttons with a symbol instead of words. A tooltip says what each one does, or gives more detail: hover on desktop, tap and hold on tablet and mobile. It stays open long enough to reach, and you can click or tap it too. Tooltips are here for accessibility, so nobody has to guess what a symbol means."
          title="Icon buttons"
        >
          <IconButtonDemo handle={contact.linkedIn.handle} />
          <TooltipRules />
        </SubSection>
        <SubSection
          id="contact-buttons"
          section="Buttons"
          intro="LinkedIn, phone and email on the contact band. A click or tap opens the link; each one's tooltip shows the detail, and clicking the tooltip copies it."
          title="Contact buttons"
        >
          <ContactDemo />
        </SubSection>
      </Section>

      <Section id="forms" title="Form fields and dropdowns">
        <SubSection
          id="dropdown"
          section="Form fields and dropdowns"
          intro="For forms and pickers: a label, then a small outlined box with the choice in orange. Click to open the list; arrow keys, Enter and Escape work too. The nav's WORK menu is a different thing (under Navigation)."
          title="Dropdown"
        >
          <SelectDemo />
        </SubSection>
      </Section>

      <Section id="cards" title="Cards">
        <SubSection
          id="work-card"
          section="Cards"
          intro="One card per case study. The whole card is a link: frosted glass at rest, it lifts on hover, and when pressed it sinks, shrinks a little and shows a faint edge."
          title="Work card"
        >
          <WorkCardDemo />
        </SubSection>
        <SubSection
          id="testimonial"
          section="Cards"
          intro="Kind words from people I've worked with: the quote first, then who said it, on a frosted tile. Not a link, so it doesn't react to hover."
          title="Testimonial"
        >
          <TestimonialDemo />
        </SubSection>
      </Section>

      <Section id="navigation" title="Navigation">
        <SubSection
          id="nav"
          section="Navigation"
          intro="The bar at the top of every page. Every state, then the real nav, with a case study page open."
          title="Header"
        >
          <NavDemo />
        </SubSection>
        <SubSection
          id="footer"
          section="Navigation"
          intro="The band at the bottom of every page, and the button that floats in the corner once you've scrolled a screen down. The example opens at the bottom of a page: scroll up inside it to watch the button sink away, and click it to jump to the top."
          title="Footer and back to top"
        >
          <FooterDemo />
        </SubSection>
      </Section>

      <Section
        id="templates"
        intro="Placeholder: whole page layouts (home, case study, blog post) filled with sample content. Coming in the next milestone."
        title="Page templates"
      />
    </div>
  );
}
