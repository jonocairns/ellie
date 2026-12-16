import { sampleTestimonials } from "@/components/design-system/samples";
import { TestimonialGrid } from "@/components/testimonial/testimonial";
import { pageMetadata } from "@/lib/metadata";

/**
 * Testimonials together, with stand-in content, shown in the layout
 * example on /design-system/components.
 * Hidden from search engines.
 */
export const metadata = pageMetadata({
  title: "Testimonials preview | Ellie Earle",
  description: "Testimonials preview for the design system.",
  path: "/design-system/frames/testimonials",
  noIndex: true,
});

export default function TestimonialsFramePage() {
  return (
    <main className="container min-h-screen bg-background py-12">
      <TestimonialGrid testimonials={sampleTestimonials} />
    </main>
  );
}
