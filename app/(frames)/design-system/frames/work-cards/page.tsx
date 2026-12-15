import { WorkCardGrid } from "@/components/card/work-card";
import { getCaseStudies } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

/**
 * The work cards together, from the case study content files, shown in
 * the layout example on /design-system/components. Hidden from search
 * engines.
 */
export const metadata = pageMetadata({
  title: "Work cards preview | Ellie Earle",
  description: "Work cards preview for the design system.",
  path: "/design-system/frames/work-cards",
  noIndex: true,
});

/** Sample pictures, until case studies have cover images (M5). */
const pictures: Record<string, { src: string; alt: string }> = {
  "house-of-travel": {
    src: "/assets/house-of-travel/design-system-preview.png",
    alt: "Pages from the House of Travel design system",
  },
  "southern-cross": {
    src: "/assets/southern-cross/procedure-checker.png",
    alt: "The Southern Cross Procedure Checker",
  },
  "be-intent": {
    src: "/assets/be-intent/choose-my-day-app.png",
    alt: "The Be Intent app's Choose My Day screens",
  },
};

export default async function WorkCardsFramePage() {
  const caseStudies = await getCaseStudies();
  const cards = caseStudies
    .filter(({ slug }) => slug in pictures)
    .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0))
    .map((entry, index) => ({
      href: `/work/${entry.slug}`,
      number: String(index + 1).padStart(2, "0"),
      company: entry.company || entry.title,
      role: entry.role,
      years: entry.period,
      image: pictures[entry.slug],
      summary: entry.summary,
    }));
  return (
    <main className="container min-h-screen bg-background py-12">
      <WorkCardGrid cards={cards} />
    </main>
  );
}
