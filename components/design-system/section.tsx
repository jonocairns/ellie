import Link from "next/link";
import type { ReactNode } from "react";

import { Eyebrow } from "@/components/eyebrow/eyebrow";

/**
 * One topic on a design system page (Colour and contrast, Atoms, ...).
 * Its title is the page's biggest visible heading, in the heading-1 style
 * (Ellie, 14 Dec 2026); the real page name is a hidden h1, so it stays an
 * h2 underneath. Leave out `intro` when its sub-sections introduce
 * themselves. Sections are set well apart, with a `strong` divider
 * between them, so it's clear where one ends (Ellie, 14 Dec 2026).
 */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-24 gap-6 border-border border-t-strong py-16 first-of-type:border-t-0 first-of-type:pt-12 tablet:scroll-mt-20 desktop:py-24 desktop:first-of-type:pt-12"
      id={id}
    >
      <div className="grid max-w-content gap-2">
        <h2 className="type-heading-1" id={`${id}-title`}>
          {title}
        </h2>
        {intro ? (
          <p className="type-body-large text-muted-foreground">{intro}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

/**
 * A topic inside a section (e.g. Colour under Colour and contrast,
 * Navigation under Organisms). Its title is a highlighted eyebrow, and
 * its intro is body-small (smaller and lighter), a step down from the section's larger
 * intro (Ellie's Figma, 15 Dec 2026).
 */
export function SubSection({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="grid gap-6 pt-6">
      <div className="grid max-w-content gap-2">
        <Eyebrow as="h3" highlight id={id}>
          {title}
        </Eyebrow>
        <p className="type-body-small text-muted-foreground">{intro}</p>
      </div>
      {children}
    </section>
  );
}

/**
 * A clickable tile that leads to another page. TEMPORARY: replaced by the
 * card component later in M3.
 */
export function LinkTile({
  href,
  title,
  children,
}: {
  href: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Link
      className="state-layer grid content-start gap-2 rounded-medium border border-border bg-surface-raised p-6 shadow-low transition duration-fast hover:shadow-medium active:shadow-pressed"
      href={href}
    >
      <span className="type-heading-3">{title}</span>
      <span className="type-body text-muted-foreground">{children}</span>
    </Link>
  );
}
