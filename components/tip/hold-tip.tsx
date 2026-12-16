"use client";

import { Slot } from "@radix-ui/react-slot";
import { type ReactElement, type ReactNode, useRef } from "react";

import { useHoldTip } from "@/components/tip/use-hold-tip";
import { cn } from "@/lib/utils";

/** A tip frozen open for /design-system: at rest, with the mouse on it,
 *  or showing its message after its action. */
export type HoldTipDemo = "open" | "hover" | "done";

/**
 * The tip rule (Ellie, 15 Dec 2026): every icon-only control says what
 * it does in a tip. Wrap the control (one element) in this.
 *
 * - Rest the mouse on the control, or hold it with a finger, and the
 *   tip opens underneath (or above, `side="top"`, near the bottom of the
 *   screen). Keyboard focus shows it too.
 * - Clicking or tapping the tip does the same as the control (or
 *   `onActivate`'s own job, like copying). A click or tap on the control
 *   always does its job straight away, and closes its tip.
 * - Timing, one-at-a-time and staying on screen: see `useHoldTip`.
 *
 * Words on the tip are what a screen reader already hears from the
 * control's aria-label, so a tip that repeats the control is hidden from
 * screen readers and skipped by Tab. A tip with its own job (copy) is a
 * real button, reached by Tab after the control.
 */
export function HoldTip({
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
  /** What the tip says, e.g. "Open menu". */
  label: ReactNode;
  /** After the words, e.g. the moon. */
  icon?: ReactNode;
  /** The icon goes before the words, and stays for `doneLabel` (the copy
   *  icon; Ellie, 16 Dec 2026). */
  iconFirst?: boolean;
  side?: "bottom" | "top";
  /** Which edge of the control the tip lines up with. */
  align?: "start" | "end";
  /** The tip's own job instead of clicking the control. Return true to
   *  show `doneLabel` for the linger time. */
  onActivate?: () => boolean | Promise<boolean>;
  /** Shown after `onActivate`, e.g. "Copied to clipboard". */
  doneLabel?: string;
  /** For screen readers, when the tip has its own job, e.g. "Copy email". */
  activateLabel?: string;
  /** No tip behaviour (e.g. inside a frozen component demo). */
  disabled?: boolean;
  demo?: HoldTipDemo;
  /** In a demo: as after a mouse hover or a finger hold. */
  via?: "mouse" | "touch";
  className?: string;
}) {
  const tip = useHoldTip({ frozenOpen: demo !== undefined });
  const control = useRef<HTMLElement>(null);
  const live = !disabled && !demo;
  const done = demo ? demo === "done" : tip.done;
  const ownJob = onActivate !== undefined;

  const activate = async () => {
    if (demo) return;
    if (onActivate) {
      if (await onActivate()) tip.finish(true);
      return;
    }
    tip.finish(false);
    control.current?.click();
  };

  return (
    <span
      className={cn("hold-tip-area relative inline-flex", className)}
      data-disabled={disabled || undefined}
      {...(live ? tip.area : {})}
    >
      <Slot
        className="hold-for-tip"
        ref={control}
        {...(live
          ? {
              ...tip.control,
              // The control did its job: its tip has done its part.
              onClick: () => tip.finish(false),
            }
          : {})}
      >
        {children}
      </Slot>
      {disabled ? null : (
        <button
          aria-hidden={ownJob ? undefined : true}
          aria-label={ownJob ? (done ? doneLabel : activateLabel) : undefined}
          className="hold-tip type-x-small flex items-center gap-2"
          {...tip.tipProps}
          data-active={(demo ? demo !== "open" : tip.done || tip.pressed) || undefined}
          data-align={align}
          data-done={done || undefined}
          data-open={(demo ? true : tip.open) || undefined}
          data-side={side}
          data-via={via ?? tip.tipProps["data-via"]}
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
          {tip.done && tip.open ? doneLabel : ""}
        </span>
      ) : null}
    </span>
  );
}
