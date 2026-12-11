"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { cn } from "@/lib/utils";

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus";

type Mode = "light" | "dark";

/** Waits for a motion token's duration (e.g. `mode-switch-duration`). */
function waitFor(token: string) {
  const value = getComputedStyle(document.documentElement).getPropertyValue(
    `--motion-${token}`,
  );
  // The build may rewrite milliseconds as seconds, so read either unit.
  const ms = Number.parseFloat(value) * (value.trim().endsWith("ms") ? 1 : 1000);
  return new Promise((resolve) => setTimeout(resolve, ms || 0));
}

/**
 * The light/dark switch (Ellie's design, 11 Dec 2026). One click or tap
 * flips it in small steps, one after the other (`mode-switch` motion
 * pattern): the knob slides across straight away; a beat after it settles
 * its icon swaps (still in the current colours); after another beat the
 * whole page cross-fades to the other mode. The knob shows the mode you're in;
 * hovering with a mouse (or reaching it with the keyboard) shows a small
 * label saying what a click will do.
 */
export function ModeSwitch({
  className,
  demo,
  demoTheme,
}: {
  className?: string;
  demo?: DemoState;
  /** /design-system only: show this mode without changing the page. */
  demoTheme?: Mode;
}) {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // While switching, the knob and icon run ahead of the page's colours.
  const [ahead, setAhead] = useState<{ position: Mode; icon: Mode } | null>(null);
  // After a click the label stays hidden until the pointer or focus leaves.
  const [quiet, setQuiet] = useState(false);
  // Ignores clicks mid-switch, and the browser's false "pointer left"
  // during the cross-fade.
  const switching = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mode: Mode =
    demoTheme ?? (mounted && resolvedTheme === "dark" ? "dark" : "light");
  const target: Mode = mode === "dark" ? "light" : "dark";
  const position = ahead?.position ?? mode;
  const icon = ahead?.icon ?? mode;
  const label = `Switch to ${target} mode`;

  async function toggle() {
    if (demoTheme || switching.current) return;
    switching.current = true;
    setQuiet(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      // 1. The knob slides across, icon and colours unchanged.
      setAhead({ position: target, icon: mode });
      await waitFor("mode-switch-duration");
      // 2. A beat once it has settled, then the icon swaps; another beat.
      await waitFor("mode-switch-settle");
      setAhead({ position: target, icon: target });
      await waitFor("mode-switch-pause");
    }

    // 3. The page changes colour. The new colours are set straight away so
    // the cross-fade captures them; next-themes remembers the choice.
    const apply = () =>
      flushSync(() => {
        const root = document.documentElement;
        root.classList.remove(mode);
        root.classList.add(target);
        root.style.colorScheme = target;
        setTheme(target);
        setAhead(null);
      });
    if (!document.startViewTransition || reduceMotion) {
      apply();
    } else {
      await document.startViewTransition(apply).finished.catch(() => {});
    }
    switching.current = false;
  }

  return (
    <button
      aria-label={label}
      className={cn(
        "mode-switch group relative inline-flex h-10 items-center rounded-round",
        className,
      )}
      data-dark={position === "dark" || undefined}
      data-demo={demo}
      data-quiet={quiet || undefined}
      onBlur={() => setQuiet(false)}
      onClick={toggle}
      onPointerLeave={() => {
        if (!switching.current) setQuiet(false);
      }}
      type="button"
    >
      {/* The faint track. */}
      <span className="block h-4 w-mode-switch rounded-round bg-mode-switch-track opacity-track" />
      {/* The knob: right in light mode, left in dark mode. */}
      <span className="mode-switch-thumb state-layer absolute top-2 left-0 flex size-6 items-center justify-center rounded-round bg-mode-switch-thumb text-mode-switch-thumb-foreground">
        {icon === "dark" ? (
          <Moon aria-hidden="true" className="size-icon-small" strokeWidth={2.75} />
        ) : (
          <Sun aria-hidden="true" className="size-icon-small" strokeWidth={2.75} />
        )}
      </span>
      <span aria-hidden="true" className="tooltip type-x-small">
        {label}
      </span>
    </button>
  );
}
