"use client";

import { Slot } from "@radix-ui/react-slot";
import { type ReactElement, type ReactNode, useRef } from "react";

import { useTooltip } from "@/components/tooltip/use-tooltip";
import { cn } from "@/lib/utils";

/** A tooltip frozen open for /design-system: at rest, with the mouse on it,
 *  pressed, or showing its message after its action. */
export type TooltipDemo = "open" | "hover" | "pressed" | "done";

/**
 * The tooltip rule (Ellie, 15 Dec 2026): every icon-only control says what
 * it does in a tooltip. Wrap the control (one element) in this.
 *
 * - Rest the mouse on the control, or hold it with a finger, and the
 *   tooltip opens underneath (or above, `side="top"`, near the bottom of the
 *   screen). Keyboard focus shows it too.
 * - Clicking or tapping the tooltip does the same as the control (or
 *   `onActivate`'s own job, like copying). A click or tap on the control
 *   always does its job straight away, and closes its tooltip.
 * - Timing, one-at-a-time and staying on screen: see `useTooltip`.
 *
 * Words on the tooltip are what a screen reader already hears from the
 * control's aria-label, so a tooltip that repeats the control is hidden from
 * screen readers and skipped by Tab. A tooltip with its own job (copy) is a
 * real button, reached by Tab after the control.
 */
export function Tooltip({
  children,
  label,
  icon,
  iconFirst = false,
  side = "bottom",
  align = "end",
  onActivate,
  doneLabel,
  activateLabel,
  disabled = false,
  demo,
  via,
  className,
}: {
  /** The control: one element, e.g. a Button or a link. */
  children: ReactElement;
  /** What the tooltip says, e.g. "Open menu". */
  label: ReactNode;
  /** After the words, e.g. the moon. */
  icon?: ReactNode;
  /** The icon goes before the words, and stays for `doneLabel` (the copy
   *  icon; Ellie, 16 Dec 2026). */
  iconFirst?: boolean;
  side?: "bottom" | "top";
  /** Which edge of the control the tooltip lines up with. */
  align?: "start" | "end";
  /** The tooltip's own job instead of clicking the control. Return true to
   *  show `doneLabel` for the linger time. */
  onActivate?: () => boolean | Promise<boolean>;
  /** Shown after `onActivate`, e.g. "Copied to clipboard". */
  doneLabel?: string;
  /** For screen readers, when the tooltip has its own job, e.g. "Copy email". */
  activateLabel?: string;
  /** No tooltip behaviour (e.g. inside a frozen component demo). */
  disabled?: boolean;
  demo?: TooltipDemo;
  /** In a demo: as after a mouse hover or a finger hold. */
  via?: "mouse" | "touch";
  className?: string;
}) {
  const tooltip = useTooltip({ frozenOpen: demo !== undefined });
  const control = useRef<HTMLElement>(null);
  const live = !disabled && !demo;
  const done = demo ? demo === "done" : tooltip.done;
  const ownJob = onActivate !== undefined;

  const activate = async () => {
    if (demo) return;
    if (onActivate) {
      if (await onActivate()) tooltip.finish(true);
      return;
    }
    tooltip.finish(false);
    control.current?.click();
  };

  return (
    <span
      className={cn("tooltip-area relative inline-flex", className)}
      data-disabled={disabled || undefined}
      {...(live ? tooltip.area : {})}
    >
      <Slot
        className="tooltip-control"
        ref={control}
        {...(live
          ? {
              ...tooltip.control,
              // The control did its job: its tooltip has done its part.
              onClick: () => tooltip.finish(false),
            }
          : {})}
      >
        {children}
      </Slot>
      {disabled ? null : (
        <button
          aria-hidden={ownJob ? undefined : true}
          aria-label={ownJob ? (done ? doneLabel : activateLabel) : undefined}
          className="tooltip type-x-small flex items-center gap-2"
          {...tooltip.tooltipProps}
          data-active={
            (demo ? demo !== "open" : tooltip.done || tooltip.pressed) || undefined
          }
          data-align={align}
          data-done={done || undefined}
          data-open={(demo ? true : tooltip.open) || undefined}
          data-pressed={(demo ? demo === "pressed" : tooltip.pressed) || undefined}
          data-side={side}
          data-via={via ?? tooltip.tooltipProps["data-via"]}
          onClick={() => void activate()}
          tabIndex={ownJob && !demo ? undefined : -1}
          type="button"
        >
          {iconFirst ? icon : null}
          {done && doneLabel ? doneLabel : label}
          {iconFirst || done ? null : icon}
        </button>
      )}
      {ownJob && live ? (
        // Screen readers hear the message too.
        <span className="sr-only" role="status">
          {tooltip.done && tooltip.open ? doneLabel : ""}
        </span>
      ) : null}
    </span>
  );
}
