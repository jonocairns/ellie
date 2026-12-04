import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Look-only states frozen for /styleguide (`data-demo`). */
export type DemoState = "hover" | "focus";

/**
 * Shared look of a nav tab (HOME, WORK, BLOG), matching the live site:
 * capitals, semibold, muted until hovered or current. An orange bar beside
 * the label grows halfway on hover and fully on the current section.
 * `data-current` marks the current section; `data-demo` freezes a state.
 */
export const tabHeadingClass = cn(
  "group flex items-center gap-2 rounded-small py-2 pr-1",
  "type-body-large font-semibold uppercase text-muted-foreground",
  "transition-colors duration-fast ease-in-out data-[current]:text-foreground",
);
export const tabClass = cn(
  tabHeadingClass,
  "hover:text-foreground data-[demo=hover]:text-foreground",
);

/**
 * The vertical line beside a nav label, the same everywhere (Ellie,
 * 4 Dec 2026): hidden at rest; half height and faint on hover; full
 * height and full strength for the current page, or straight after a
 * click while the page loads (`data-selecting`). No background shading.
 * Headings (`interactive={false}`) only show it when current.
 */
export function TabIndicator({
  interactive = true,
  size = "tab",
}: {
  interactive?: boolean;
  /** Tabs in the bar, or the slightly shorter items in a drawer. */
  size?: "tab" | "item";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "w-nav-indicator shrink-0 rounded-round bg-nav-indicator",
        size === "tab" ? "h-6" : "h-5",
        "scale-y-0 opacity-indicator-hover transition duration-fast ease-out",
        interactive && "group-hover:scale-y-50 group-data-[demo=hover]:scale-y-50",
        "group-data-[current]:scale-y-100 group-data-[current]:opacity-100",
        "group-aria-[current=page]:scale-y-100 group-aria-[current=page]:opacity-100",
        "group-data-[selecting]:scale-y-100 group-data-[selecting]:opacity-100",
      )}
    />
  );
}

export function NavTab({
  href,
  children,
  current = false,
  page = false,
  demo,
  selecting = false,
  onSelect,
  className,
}: {
  href: string;
  children: ReactNode;
  /** This tab's section is the one you're in. */
  current?: boolean;
  /** This tab's page is exactly the one you're on. */
  page?: boolean;
  demo?: DemoState;
  /** Clicked: the line is growing before the page changes. */
  selecting?: boolean;
  /** In a drawer: let the line finish before going to the page. */
  onSelect?: (href: string, event: MouseEvent) => void;
  className?: string;
}) {
  return (
    <Link
      aria-current={page ? "page" : undefined}
      className={cn(tabClass, className)}
      data-current={current ? "" : undefined}
      data-demo={demo}
      data-selecting={selecting ? "" : undefined}
      href={href}
      onClick={onSelect ? (event) => onSelect(href, event) : undefined}
    >
      <TabIndicator />
      {children}
    </Link>
  );
}
