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
  id,
  className,
  children,
}: {
  as?: "p" | "h2" | "h3" | "span";
  highlight?: boolean;
  id?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={cn(
        "type-eyebrow",
        highlight
          ? "w-fit bg-eyebrow-highlight px-1 text-eyebrow-highlight-foreground"
          : "text-eyebrow",
        className,
      )}
      id={id}
    >
      {children}
    </Tag>
  );
}
