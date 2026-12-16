"use client";

import { useTheme } from "next-themes";
import { type ReactNode, useEffect, useMemo, useState } from "react";

import { LocalModeContext, type Mode } from "@/components/theme/local-mode";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { cn } from "@/lib/utils";

/**
 * Every example in the design system sits in one of these (Ellie, 16 Dec
 * 2026): one panel, with its own light/dark switch in the bottom right
 * corner. The switch flips this panel only. The site's own switch, in
 * the header, sets the page and brings every panel along with it.
 */
export function ExamplePanel({
  label,
  wide = false,
  className,
  children,
}: {
  /** What it shows, for screen readers, e.g. "Buttons". */
  label: string;
  /** Edge to edge on phones, for states tables and layouts. */
  wide?: boolean;
  /** Classes for the part around the example, e.g. its padding. */
  className?: string;
  children: ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  // Only set while the panel differs from the page.
  const [own, setOwn] = useState<Mode | null>(null);
  // The site's mode is only known in the browser.
  const [site, setSite] = useState<Mode>();

  // The site's switch was used: every panel follows it.
  useEffect(() => {
    setSite(resolvedTheme === "dark" ? "dark" : "light");
    setOwn(null);
  }, [resolvedTheme]);

  const value = useMemo(
    () => ({
      mode: own ?? site,
      setMode: (next: Mode) => setOwn(next === site ? null : next),
    }),
    [own, site],
  );

  return (
    <LocalModeContext value={value}>
      <figure
        aria-label={label}
        className={cn(
          "example-panel border border-border bg-background text-foreground",
          own,
        )}
        data-wide={wide || undefined}
      >
        <div className={className}>{children}</div>
        <div className="flex justify-end border-border border-t px-6 py-1">
          <ModeSwitch tooltipSide="top" />
        </div>
      </figure>
    </LocalModeContext>
  );
}
