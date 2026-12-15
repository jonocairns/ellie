import type { WorkCardProps } from "@/components/card/work-card";
import type { TestimonialProps } from "@/components/testimonial/testimonial";

/*
 * Stand-in content for the component library (Ellie, 16 Dec 2026): each
 * piece of text says what it is, so nobody mistakes an example for the
 * real thing.
 */

export const sampleCard: WorkCardProps = {
  href: "#card-1",
  number: "01",
  company: "Company name",
  role: "Role",
  years: "Years",
  image: { src: "/assets/image-placeholder.svg", alt: "Image placeholder" },
  summary:
    "Summary text: one or two sentences on the case study, covering the problem and what changed.",
};

export const sampleCards: WorkCardProps[] = [1, 2, 3].map((number) => ({
  ...sampleCard,
  href: `#card-${number}`,
  number: `0${number}`,
}));

/** Different lengths, to show how the tiles pack together. */
export const sampleTestimonials: TestimonialProps[] = [
  "Quote text: a few sentences from someone I've worked with, in their own words.",
  "Longer quote text. Tiles keep their own height, so a longer quote makes a taller tile and the others close up around it. The gap between tiles always stays the same.",
  "Short quote text.",
  "Quote text: a few sentences from someone I've worked with, in their own words. Some people say a little more than others.",
].map((quote) => ({ name: "Name", role: "Role", quote }));
