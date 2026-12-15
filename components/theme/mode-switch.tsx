"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { useHoldTip } from "@/components/tip/use-hold-tip";
import { cn } from "@/lib/utils";

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus" | "pressed";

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
 * flips it in two steps, one after the other (`mode-switch` motion
 * pattern): the knob slides across straight away while its sun fades
 * into a moon (or back), still in the current colours; a beat after it
 * settles, the whole page, knob included, cross-fades to the other mode.
 * The knob shows the mode you're in; hovering with a mouse (or reaching
 * it with the keyboard) shows a small label saying what a click will do.
 * On a touch screen, holding it opens the same words as a hold tip
 * (`useHoldTip`, like the contact buttons' copy tip; Ellie, 15 Dec
 * 2026): let go, then tap the tip to switch. A plain tap switches.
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
  // While switching, the knob (and its icon) run ahead of the page's colours.
  const [ahead, setAhead] = useState<Mode | null>(null);
  // After a click the label stays hidden until the pointer or focus leaves.
  const [quiet, setQuiet] = useState(false);
  // Ignores clicks mid-switch, and the browser's false "pointer left"
  // during the cross-fade.
  const switching = useRef(false);
  // Touch only: a mouse gets the hover label inside the button.
  const tip = useHoldTip({ hover: false });

  useEffect(() => {
    setMounted(true);
  }, []);

  const mode: Mode =
    demoTheme ?? (mounted && resolvedTheme === "dark" ? "dark" : "light");
  const target: Mode = mode === "dark" ? "light" : "dark";
  const position = ahead ?? mode;
  const label = `Switch to ${target} mode`;
  const TargetIcon = target === "dark" ? Moon : Sun;

  async function toggle() {
    if (demoTheme || switching.current) return;
    switching.current = true;
    setQuiet(true);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduceMotion) {
      // 1. The knob slides across as its icon fades to the other one;
      // colours unchanged. Then a beat.
      setAhead(target);
      await waitFor("mode-switch-duration");
      await waitFor("mode-switch-pause");
    }

    // 2. The page changes colour. The new colours are set straight away so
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
    <div
      className={cn("relative inline-flex", className)}
      {...(demoTheme ? {} : tip.area)}
    >
      <button
        aria-label={label}
        className="mode-switch hold-for-tip group relative inline-flex h-10 items-center rounded-round"
        data-dark={position === "dark" || undefined}
        data-demo={demo}
        data-quiet={quiet || undefined}
        onBlur={() => setQuiet(false)}
        onClick={toggle}
        {...(demoTheme ? {} : tip.control)}
        onPointerLeave={() => {
          if (!switching.current) setQuiet(false);
        }}
        type="button"
      >
        {/* The faint track. */}
        <span className="block h-4 w-mode-switch rounded-round bg-mode-switch-track opacity-track" />
        {/* The knob: right with a sun in light mode, left with a moon in dark. */}
        <span className="mode-switch-thumb state-layer absolute top-2 left-0 grid size-6 place-items-center rounded-round bg-mode-switch-thumb text-mode-switch-thumb-foreground">
          <Sun
            aria-hidden="true"
            className="mode-switch-sun col-start-1 row-start-1 size-icon-small"
            strokeWidth={2.75}
          />
          <Moon
            aria-hidden="true"
            className="mode-switch-moon col-start-1 row-start-1 size-icon-small"
            strokeWidth={2.75}
          />
        </span>
        <span aria-hidden="true" className="tooltip type-x-small">
          {label}
        </span>
      </button>
      {demoTheme ? null : (
        <button
          aria-hidden="true"
          className="tooltip hold-tip type-x-small flex items-center gap-2"
          {...tip.tipProps}
          onClick={() => {
            tip.finish(false);
            void toggle();
          }}
          tabIndex={-1}
          type="button"
        >
          {label}
          <TargetIcon aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
