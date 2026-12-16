"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { type Mode, useLocalMode } from "@/components/theme/local-mode";
import { Tooltip, type TooltipDemo } from "@/components/tooltip/tooltip";

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus" | "pressed";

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
 * The knob shows the mode you're in; its tooltip (the tooltip rule, `Tooltip`)
 * says what a click will do, with the other mode's icon.
 *
 * Inside a part of the page with its own mode (`LocalModeContext`, the
 * design system's example panels) it flips that part only.
 */
export function ModeSwitch({
  className,
  demo,
  frozen = false,
  tooltipDemo,
  tooltipSide,
  tooltipVia,
}: {
  className?: string;
  demo?: DemoState;
  /** /design-system only: a picture of the switch, without its tooltip. */
  frozen?: boolean;
  /** /design-system only: freeze the tooltip open (the tooltip rule's demo). */
  tooltipDemo?: TooltipDemo;
  /** Above, when the switch is near the bottom of something. */
  tooltipSide?: "bottom" | "top";
  tooltipVia?: "mouse" | "touch";
}) {
  const local = useLocalMode();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // While switching, the knob (and its icon) run ahead of the page's colours.
  const [ahead, setAhead] = useState<Mode | null>(null);
  // Ignores clicks mid-switch.
  const switching = useRef(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const mode: Mode =
    local?.mode ?? (mounted && resolvedTheme === "dark" ? "dark" : "light");
  const target: Mode = mode === "dark" ? "light" : "dark";
  const position = ahead ?? mode;
  const label = `Switch to ${target} mode`;
  const TargetIcon = target === "dark" ? Moon : Sun;

  async function toggle() {
    if (tooltipDemo || switching.current) return;
    switching.current = true;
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
        setAhead(null);
        if (local) {
          local.setMode(target);
          return;
        }
        const root = document.documentElement;
        root.classList.remove(mode);
        root.classList.add(target);
        root.style.colorScheme = target;
        setTheme(target);
      });
    if (!document.startViewTransition || reduceMotion) {
      apply();
    } else {
      await document.startViewTransition(apply).finished.catch(() => {});
    }
    switching.current = false;
  }

  return (
    <Tooltip
      align="end"
      className={className}
      demo={tooltipDemo}
      disabled={frozen}
      icon={<TargetIcon aria-hidden="true" />}
      label={label}
      side={tooltipSide}
      via={tooltipVia}
    >
      <button
        aria-label={label}
        className="mode-switch group relative inline-flex h-10 items-center rounded-round"
        data-dark={position === "dark" || undefined}
        data-demo={demo}
        onClick={toggle}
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
      </button>
    </Tooltip>
  );
}
