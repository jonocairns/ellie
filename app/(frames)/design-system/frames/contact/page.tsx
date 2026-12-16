import { ContactButtons } from "@/components/contact/contact-buttons";
import { getContactDetails } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The contact band on its own, shown inside the tablet and phone previews
 * on /design-system/components. Hold a button (finger) or rest on it
 * (mouse) to see its details, then let go or click to copy them. Hidden from
 * search engines.
 */
export const metadata = pageMetadata({
  title: "Contact buttons preview | Ellie Earle",
  description: "Contact buttons preview for the design system.",
  path: "/design-system/frames/contact",
  noIndex: true,
});

export default async function ContactFramePage() {
  const details = await getContactDetails();
  return (
    <main className="grid min-h-screen overflow-x-clip content-center gap-6 bg-contact-band p-8">
      <p className="dark type-body text-foreground">
        Hold a button, then tap the tooltip to copy.
      </p>
      <ContactButtons details={details} />
    </main>
  );
}
