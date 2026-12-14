import { ContactButtons } from "@/components/contact/contact-buttons";
import { sampleContactDetails } from "@/lib/contact";
import { pageMetadata } from "@/lib/metadata";

/**
 * The contact band on its own, shown inside the tablet and phone previews
 * on /design-system/components. Below desktop width there's no hover
 * label: hold a button (finger or mouse) to see its details. Hidden from
 * search engines.
 */
export const metadata = pageMetadata({
  title: "Contact buttons preview | Ellie Earle",
  description: "Contact buttons preview for the design system.",
  path: "/design-system/frames/contact",
  noIndex: true,
});

export default function ContactFramePage() {
  return (
    <main className="grid min-h-screen content-center gap-6 bg-contact-band p-8">
      <p className="dark type-body text-foreground">
        Hold a button to see its details.
      </p>
      <ContactButtons details={sampleContactDetails} />
    </main>
  );
}
