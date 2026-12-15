import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * The eyebrow: small orange capitals above a title (see the `eyebrow`
 * type step). Two styles, both kept until Ellie decides once the whole
 * site is together (15 Dec 2026):
 * - plain: orange text.
 * - highlight: an orange block, light text in light mode and dark text
 *   in dark mode (her Figma).
 */
export function Eyebrow({
  as: Tag = "p",
  highlight = false,
  size = "medium",
  id,
  className,
  children,
}: {
  as?: "p" | "h2" | "h3" | "span";
  highlight?: boolean;
  /** `small` (x-small text) labels things inside a tile, e.g. the states table. */
  size?: "medium" | "small";
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        size === "small" ? "type-x-small font-semibold uppercase" : "type-eyebrow",
        highlight
          ? // Bold in dark mode: dark text on a light block looks thinner
            // than light on dark (Ellie, 15 Dec 2026).
            "w-fit bg-eyebrow-highlight px-1 text-eyebrow-highlight-foreground dark:font-bold"
          : "text-eyebrow",
        className,
      )}
      id={id}
    >
      {children}
    </Tag>
  );
}
