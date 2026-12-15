import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/button/button";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { cn } from "@/lib/utils";
import { breakpoints, widths } from "@/tokens/tokens";

export type WorkCardProps = {
  href: string;
  /** "01", "02"... Left out for cards that aren't numbered case studies. */
  number?: string;
  company: string;
  role: string;
  years: string;
  image: { src: string; alt: string };
  summary: string;
  /** Freezes a look for /design-system. */
  demo?: "hover" | "focus" | "pressed";
};

/**
 * A work or case study card (Ellie, 14 Dec 2026). The whole card is one
 * link. Frosted glass (it shows only over something colourful behind
 * it), a `low` shadow at rest that lifts to `high` on hover; pressed, it
 * takes the `pressed` shadow, shrinks a little (`press` motion pattern)
 * and shows a faint edge (`card-pressed-outline`) to set it apart from
 * the page. "View case study" shows the quiet button's hover pill while
 * the card is hovered.
 */
export function WorkCard({
  href,
  number,
  company,
  role,
  years,
  image,
  summary,
  demo,
}: WorkCardProps) {
  return (
    <Link
      className={cn(
        "group glass press-shrink flex h-full flex-col gap-6 rounded-medium border border-transparent p-6 text-card-foreground shadow-low",
        "hover:shadow-high data-[demo=hover]:shadow-high",
        "active:border-card-pressed-outline active:shadow-pressed",
        "data-[demo=pressed]:border-card-pressed-outline data-[demo=pressed]:shadow-pressed",
      )}
      data-demo={demo}
      href={href}
    >
      <div className="grid gap-1">
        <h3 className="type-heading-3">{number ? `${number} ${company}` : company}</h3>
        <p className="type-small text-muted-foreground">
          {role} · {years}
        </p>
      </div>
      <div className="relative aspect-video overflow-hidden rounded-small bg-surface-subtle">
        <Image
          alt={image.alt}
          className="object-cover"
          fill
          // Two cards across from desktop width, one below it.
          sizes={`(min-width: ${breakpoints.desktop}px) ${widths.content / 2}px, 100vw`}
          src={image.src}
        />
      </div>
      <p className="type-body flex-1 text-muted-foreground">{summary}</p>
      {/* The quiet button's look, as plain text: the card is the link. */}
      <Button
        asChild
        className="self-end group-hover:after:opacity-100 group-data-[demo]:after:opacity-100"
        size="small"
        variant="quiet"
      >
        <span>
          View case study
          <ChevronUpIcon className="rotate-90" />
        </span>
      </Button>
    </Link>
  );
}

/** Work cards together: two across on desktop, one on tablet and phone. */
export function WorkCardGrid({ cards }: { cards: WorkCardProps[] }) {
  return (
    <ul className="grid gap-6 desktop:grid-cols-2">
      {cards.map((card) => (
        <li key={card.href}>
          <WorkCard {...card} />
        </li>
      ))}
    </ul>
  );
}
