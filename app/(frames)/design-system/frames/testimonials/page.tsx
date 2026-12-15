import { TestimonialGrid } from "@/components/testimonial/testimonial";
import { getTestimonials } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The testimonials on their own, from the content files, shown inside
 * the phone, tablet and desktop previews on /design-system/components.
 * Hidden from search engines.
 */
export const metadata = pageMetadata({
  title: "Testimonials preview | Ellie Earle",
  description: "Testimonials preview for the design system.",
  path: "/design-system/frames/testimonials",
  noIndex: true,
});

export default async function TestimonialsFramePage() {
  const testimonials = await getTestimonials();
  return (
    <main className="container min-h-screen bg-background py-12">
      <TestimonialGrid testimonials={testimonials} />
    </main>
  );
}
