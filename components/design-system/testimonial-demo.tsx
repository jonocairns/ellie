import { LayoutPreview } from "@/components/design-system/layout-preview";

/**
 * Testimonials laid out together, with stand-in content. No states table: a
 * testimonial isn't clickable, so it only has its resting look.
 */
export function TestimonialDemo() {
  return (
    <LayoutPreview
      heights={{ desktop: 480, tablet: 560, phone: 844 }}
      label="Testimonials"
      src="/design-system/frames/testimonials"
    />
  );
}
