import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const modes = ["light", "dark"] as const;
export type Mode = (typeof modes)[number];

/**
 * A watermark label inside a design system tile (Ellie, 15 Dec 2026):
 * small text with an icon, in the tile's text colour faded to the
 * `watermark` opacity, which is tested to stay AA on every tile.
 */
export function TileLabel({
  icon,
  children,
  className,
}: {
  icon: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "type-small flex items-center gap-2 text-foreground opacity-watermark [&_svg]:size-icon-small",
        className,
      )}
    >
      {icon}
      {children}
    </span>
  );
}

/** "Light mode" with a sun, or "Dark mode" with a moon. */
export function ModeLabel({ mode, className }: { mode: Mode; className?: string }) {
  return (
    <TileLabel
      className={className}
      icon={mode === "light" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
    >
      {mode === "light" ? "Light mode" : "Dark mode"}
    </TileLabel>
  );
}

/**
 * Light and dark side by side (Ellie, 15 Dec 2026: every light and dark
 * example says which it is). Each tile carries its mode as a watermark
 * in its bottom right corner. Pass a function that draws one tile; give
 * it the `mode` as a class so it takes that mode's colours, and at
 * least spacing 8 of padding at the bottom so the label has room.
 */
export function ModePair({
  children,
  className,
  onBand = false,
}: {
  children: (mode: Mode) => ReactNode;
  /** Extra classes for the two-column grid. */
  className?: string;
  /** Tiles on the contact band: the label uses the band's light text. */
  onBand?: boolean;
}) {
  return (
    <div className={cn("grid gap-6 desktop:grid-cols-2", className)}>
      {modes.map((mode) => (
        <figure className="relative grid" key={mode}>
          {children(mode)}
          <figcaption
            className={cn(
              "pointer-events-none absolute right-6 bottom-2",
              onBand ? "dark" : mode,
            )}
          >
            <ModeLabel mode={mode} />
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
