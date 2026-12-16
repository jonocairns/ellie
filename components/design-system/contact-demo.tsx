import { LayoutPreview } from "@/components/design-system/layout-preview";

/**
 * The contact buttons live on the contact band. Their states are in the
 * buttons table (Ellie, 15 Dec 2026).
 */
export function ContactDemo() {
  return (
    <LayoutPreview
      heights={{ desktop: 320, tablet: 320, phone: 320 }}
      label="Contact buttons"
      src="/design-system/frames/contact"
    />
  );
}
