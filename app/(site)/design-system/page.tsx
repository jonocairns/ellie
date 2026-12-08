import { LinkTile, PageHeader } from "@/components/design-system/section";
import { pageMetadata } from "@/lib/metadata";

/**
 * The design system overview (Ellie, 8 Dec 2026): linked from the footer
 * and the work page, leading to its two halves. Hidden from search
 * engines until launch (M7). Text is placeholder until the content pass.
 */
export const metadata = pageMetadata({
  title: "Design system | Ellie Earle",
  description: "The design tokens and components behind earle.co.nz.",
  path: "/design-system",
  noIndex: true,
});

export default function DesignSystemPage() {
  return (
    <div className="container grid gap-10 py-12">
      <PageHeader parent={false} title="Design system">
        {/* Placeholder: Ellie to write this intro in the content pass. */}
        Placeholder intro: why I built a design system for my own portfolio, how it's
        organised, and what it shows about the way I work. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit.
      </PageHeader>
      <div className="grid gap-6 tablet:grid-cols-2">
        <LinkTile href="/design-system/style-guide" title="Style guide">
          The foundations: colour, type, spacing, corners, shadows, layout and motion,
          with the contrast of every colour pairing.
        </LinkTile>
        <LinkTile href="/design-system/components" title="Component library">
          The building blocks, from atoms to templates, in every state, in light and
          dark mode, at phone, tablet and desktop sizes.
        </LinkTile>
      </div>
    </div>
  );
}
