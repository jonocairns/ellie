import { LayoutPreview } from "@/components/design-system/layout-preview";

/**
 * The testimonials from the content files, live. No states table: a
 * testimonial isn't clickable, so it only has its resting look.
 */
export function TestimonialDemo() {
  return (
    <LayoutPreview
      heights={{ desktop: 720, tablet: 720, phone: 844 }}
      label="Testimonials"
      src="/design-system/frames/testimonials"
    />
  );
}
