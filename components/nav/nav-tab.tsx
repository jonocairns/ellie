import Link from "next/link";
import type { ReactNode } from "react";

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
 * The bar beside a nav label: full height on the current section or page.
 * Tabs: orange, and grows halfway on hover. Menu items (`tone="menu"`):
 * in the WORK menu's text colour, current page only (Ellie, 4 Dec 2026),
 * since hover there already has a background.
 */
export function TabIndicator({
  interactive = true,
  tone = "tab",
}: {
  interactive?: boolean;
  tone?: "tab" | "menu";
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "w-nav-indicator shrink-0 rounded-round",
        tone === "tab" ? "h-6 bg-nav-indicator" : "h-5 bg-nav-menu-indicator",
        "scale-y-0 transition-transform duration-fast ease-out",
        interactive &&
          tone === "tab" &&
          "group-hover:scale-y-50 group-data-[demo=hover]:scale-y-50",
        "group-data-[current]:scale-y-100 group-aria-[current=page]:scale-y-100",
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
  className,
}: {
  href: string;
  children: ReactNode;
  /** This tab's section is the one you're in. */
  current?: boolean;
  /** This tab's page is exactly the one you're on. */
  page?: boolean;
  demo?: DemoState;
  className?: string;
}) {
  return (
    <Link
      aria-current={page ? "page" : undefined}
      className={cn(tabClass, className)}
      data-current={current ? "" : undefined}
      data-demo={demo}
      href={href}
    >
      <TabIndicator />
      {children}
    </Link>
  );
}
