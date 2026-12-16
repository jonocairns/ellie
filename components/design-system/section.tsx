import Link from "next/link";
import { Fragment, type ReactNode } from "react";

import { Eyebrow } from "@/components/eyebrow/eyebrow";

/**
 * The page's name (Ellie, 16 Dec 2026). From tablet up it sits on the
 * same line as "About this site" in the sidebar, so at the top of the
 * page the two read together. On phones the bar under the header already
 * names the page, so only screen readers get it.
 */
export function PageTitle({ children }: { children: ReactNode }) {
  return (
    <div className="tablet:pt-10">
      {/* The line itself is the size of the sidebar's title and the words
          are bigger, so the letters share a baseline at every width. */}
      <h1 className="type-heading-3 sr-only tablet:not-sr-only">
        <span className="type-heading-1 on-smaller-line">{children}</span>
      </h1>
    </div>
  );
}

/** The section part of a heading: green capitals (Ellie, 16 Dec 2026). */
const sectionName = "type-eyebrow text-brand";

/**
 * One section of a design system page (Colour and contrast, Buttons, ...).
 * Each of its topics names it, so it has no title of its own. A section
 * with no topics has an `intro` instead, under its name alone. On phones
 * the bar under the header names the section, so it isn't repeated
 * (Ellie, 16 Dec 2026). A `strong` divider sits between sections.
 */
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  /** Only for a section without topics. */
  intro?: string;
  children?: ReactNode;
}) {
  return (
    <section
      aria-labelledby={`${id}-title`}
      className="grid scroll-mt-24 grid-cols-1 gap-12 border-border border-t-strong py-16 first-of-type:border-t-0 first-of-type:pt-8 tablet:scroll-mt-20 tablet:first-of-type:pt-10"
      id={id}
    >
      {intro ? (
        <div className="grid grid-cols-1 gap-6">
          <div className="grid max-w-content gap-2">
            <h2
              className={`${sectionName} sr-only tablet:not-sr-only`}
              id={`${id}-title`}
            >
              {title}
            </h2>
            <p className="type-body-small text-muted-foreground">{intro}</p>
          </div>
          {children}
        </div>
      ) : (
        <>
          <h2 className="sr-only" id={`${id}-title`}>
            {title}
          </h2>
          {children}
        </>
      )}
    </section>
  );
}

/**
 * A topic inside a section, headed "BUTTONS / TYPES AND STATES": the
 * section in green, then the topic as a highlighted eyebrow (Ellie, 16
 * Dec 2026). On phones, only the topic.
 */
export function SubSection({
  id,
  section,
  title,
  intro,
  children,
}: {
  id: string;
  /** The section it's in, as in the sidebar. */
  section: string;
  title: string;
  intro: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="grid grid-cols-1 gap-6">
      <div className="grid max-w-content gap-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {/* Screen readers have it from the section's own heading. */}
          <span
            aria-hidden="true"
            className={`${sectionName} hidden gap-2 tablet:inline-flex`}
          >
            {section}
            <span className="text-accent">/</span>
          </span>
          <Eyebrow as="h3" highlight id={id}>
            {title}
          </Eyebrow>
        </div>
        <p className="type-body-small text-muted-foreground">{intro}</p>
      </div>
      {children}
    </section>
  );
}

/**
 * What things are or do, as name and description: names in bold, the
 * descriptions in the same style as the text around them (Ellie, 16 Dec
 * 2026).
 */
export function FactList({ facts }: { facts: [name: string, what: ReactNode][] }) {
  return (
    <dl className="type-body-small grid max-w-content gap-x-6 gap-y-2 tablet:grid-cols-2">
      {facts.map(([name, what]) => (
        <Fragment key={name}>
          <dt className="font-semibold text-foreground">{name}</dt>
          <dd className="pb-2 text-muted-foreground tablet:pb-0">{what}</dd>
        </Fragment>
      ))}
    </dl>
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
