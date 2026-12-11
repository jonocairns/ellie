import Link from "next/link";

import { pageMetadata } from "@/lib/metadata";

/**
 * PLACEHOLDER (8 Dec 2026) so the footer link leads somewhere. Ellie
 * writes the real statement later (PRD: standard met, how it's tested,
 * known issues). Hidden from search engines until then.
 */
export const metadata = pageMetadata({
  title: "Accessibility | Ellie Earle",
  description: "Accessibility statement for earle.co.nz.",
  path: "/accessibility",
  noIndex: true,
});

export default function AccessibilityPage() {
  return (
    <div className="container grid max-w-content gap-4 py-16">
      <h1 className="type-heading-1">Accessibility</h1>
      <p className="type-body-large text-muted-foreground">
        This statement is being written. The site is being built to meet WCAG 2.2 level
        AA in both light and dark mode, and every text and background colour pairing is
        checked automatically. You can see those checks in the{" "}
        <Link
          className="text-accent-strong underline underline-offset-4"
          href="/design-system/style-guide#contrast"
        >
          design system
        </Link>
        .
      </p>
    </div>
  );
}
