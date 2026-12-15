import { WorkCardGrid } from "@/components/card/work-card";
import { sampleCards } from "@/components/design-system/samples";
import { pageMetadata } from "@/lib/metadata";

/**
 * Work cards together, with stand-in content, shown in the layout example
 * on /design-system/components. Hidden from search engines.
 */
export const metadata = pageMetadata({
  title: "Work cards preview | Ellie Earle",
  description: "Work cards preview for the design system.",
  path: "/design-system/frames/work-cards",
  noIndex: true,
});

export default function WorkCardsFramePage() {
  return (
    <main className="container min-h-screen bg-background py-12">
      <WorkCardGrid cards={sampleCards} />
    </main>
  );
}
