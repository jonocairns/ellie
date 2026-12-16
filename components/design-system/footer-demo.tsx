import { LayoutPreview } from "@/components/design-system/layout-preview";

/**
 * The real footer and back-to-top button, live. The button's states are
 * in the buttons table ("Floating icon").
 */
export function FooterDemo() {
  return (
    <LayoutPreview
      heights={{ desktop: 640, tablet: 600, phone: 760 }}
      label="Footer"
      src="/design-system/frames/footer"
    />
  );
}
