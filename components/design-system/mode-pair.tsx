import { Moon, Sun } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export const modes = ["light", "dark"] as const;
export type Mode = (typeof modes)[number];

/**
 * Light and dark side by side, each captioned with a sun or moon and its
 * mode underneath, like the device previews' captions (Ellie, 15 Dec
 * 2026: every light and dark example says which it is). Pass a function
 * that draws one example; give it the `mode` as a class so it takes that
 * mode's colours.
 */
export function ModePair({
  children,
  className,
}: {
  children: (mode: Mode) => ReactNode;
  /** Extra classes for the two-column grid. */
  className?: string;
}) {
  return (
    <div className={cn("grid gap-6 desktop:grid-cols-2", className)}>
      {modes.map((mode) => (
        <figure className="grid content-start gap-2" key={mode}>
          {children(mode)}
          <figcaption className="type-small flex items-center gap-2 text-muted-foreground">
            {mode === "light" ? (
              <Sun aria-hidden="true" className="size-icon-small" />
            ) : (
              <Moon aria-hidden="true" className="size-icon-small" />
            )}
            {mode === "light" ? "Light mode" : "Dark mode"}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
