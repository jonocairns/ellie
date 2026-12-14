import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Top of a design system page: the title and a short intro. (The way
 * back to the overview is "About this site" in the header.)
 */
export function PageHeader({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <header className="grid max-w-content gap-4 pb-6">
      <h1 className="type-display">{title}</h1>
      <p className="type-body-large text-muted-foreground">{children}</p>
    </header>
  );
}

/**
 * One topic on a design system page (Colour and contrast, Atoms, ...).
 * Leave out `intro` when its sub-sections introduce themselves.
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
      className="grid scroll-mt-24 gap-6 border-border border-t py-12 first-of-type:border-t-0 tablet:scroll-mt-20"
      id={id}
    >
      <div className="grid max-w-content gap-2">
        <h2 className="type-heading-2" id={`${id}-title`}>
          {title}
        </h2>
        {intro ? <p className="type-body text-muted-foreground">{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

/** A component inside a section (e.g. Navigation under Organisms). */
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
        <h3 className="type-heading-3" id={id}>
          {title}
        </h3>
        <p className="type-body text-muted-foreground">{intro}</p>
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
