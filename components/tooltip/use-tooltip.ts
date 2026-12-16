"use client";

import {
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
  type TouchEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";

import { motion, spacing } from "@/tokens/tokens";

/** How far a finger can drift before a hold counts as a scroll, in px
 *  (a browser default). */
const touchSlop = 10;

/** Room a tooltip keeps from the edges of the screen, in px. */
const screenMargin = spacing["4"];

/** Closes the tooltip that's open, if any: only one shows at a time, so
 *  opening another fades this one out as the new one fades in. */
let closeOpenTip: (() => void) | undefined;

/**
 * The timing behind the tooltip rule (`Tooltip`; Ellie, 15 Dec 2026): a
 * clickable label under a control. The control itself always does its
 * own job on a click or tap.
 *
 * - Mouse: resting on the control for `motion.tooltip.hover` opens
 *   the tooltip; once the mouse leaves the control and tooltip, it waits
 *   `motion.tooltip.stay` to be clicked before fading.
 * - Finger: holding the control for `motion.tooltip.hold` opens it; letting
 *   go, wherever the finger has slid, leaves it open for
 *   `motion.tooltip.stay` to tap, and doesn't trigger the control. It
 *   doesn't fade while a finger is on it.
 * - Only one tooltip is open at a time, across the page.
 * - The tooltip slides sideways if needed to stay fully on screen, and sits
 *   a little further below the control after a hold (`via` is "touch") so it
 *   shows clear of the finger.
 *
 * Touch events rather than pointer events for fingers: iPhones cancel a
 * pointer when their magnifier starts.
 */
export function useTooltip({
  frozenOpen = false,
}: {
  /** Shown open by a demo: still kept on screen. */
  frozenOpen?: boolean;
} = {}) {
  const [open, setOpen] = useState(false);
  const [done, setDone] = useState(false);
  /** A finger is on the tooltip. Phones don't reliably say so in CSS. */
  const [pressed, setPressed] = useState(false);
  /** A finger is on the control, likewise. */
  const [controlPressed, setControlPressed] = useState(false);
  const [via, setVia] = useState<"mouse" | "touch">("mouse");
  const [shift, setShift] = useState(0);
  const shiftNow = useRef(0);
  const tooltip = useRef<HTMLButtonElement>(null);
  const openedByHold = useRef(false);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const start = useRef({ x: 0, y: 0 });

  // The same function for the tooltip's whole life, so it can be compared.
  const closeThis = useRef(() => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    setOpen(false);
  });
  const claim = () => {
    if (closeOpenTip && closeOpenTip !== closeThis.current) closeOpenTip();
    closeOpenTip = closeThis.current;
  };

  useEffect(
    () => () => {
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
      if (closeOpenTip === closeThis.current) closeOpenTip = undefined;
    },
    [],
  );

  // Keep the whole tooltip on screen: measure where it would sit unshifted,
  // then slide it in from whichever edge it crosses.
  // biome-ignore lint/correctness/useExhaustiveDependencies: re-measure when it opens or its text changes.
  useLayoutEffect(() => {
    const element = tooltip.current;
    if (!element || !(open || frozenOpen)) return;
    // A picture in the states table: it can be off screen, and that's fine.
    if (element.closest("[inert]")) return;
    const box = element.getBoundingClientRect();
    const left = box.left - shiftNow.current;
    const right = box.right - shiftNow.current;
    const width = document.documentElement.clientWidth;
    let next = 0;
    if (left < screenMargin) next = screenMargin - left;
    else if (right > width - screenMargin) next = width - screenMargin - right;
    shiftNow.current = next;
    setShift(next);
  }, [open, done, frozenOpen]);

  const show = (by: "mouse" | "touch") => {
    clearTimeout(closeTimer.current);
    claim();
    setVia(by);
    setDone(false);
    setOpen(true);
  };
  const closeAfter = (delay: number) => {
    clearTimeout(openTimer.current);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(false), delay);
  };
  const close = closeThis.current;

  /** After the tooltip's action: show a message for the linger time (e.g.
   *  "Copied to clipboard"), or just close. */
  const finish = (message: boolean) => {
    if (!message) {
      close();
      return;
    }
    claim();
    setDone(true);
    setOpen(true);
    closeAfter(motion.linger);
  };

  return {
    open,
    done,
    pressed,
    finish,
    /** Props for the tooltip button. */
    tooltipProps: {
      ref: tooltip,
      "data-open": open || undefined,
      "data-via": via,
      style: shift ? { translate: `${shift}px 0` } : undefined,
      // A finger on the tooltip: it waits, and the tap lands on letting go.
      onPointerDown: (event: PointerEvent) => {
        if (event.pointerType === "mouse") return;
        clearTimeout(closeTimer.current);
        setPressed(true);
      },
      onPointerUp: (event: PointerEvent) => {
        if (event.pointerType === "mouse") return;
        setPressed(false);
        closeAfter(motion.tooltip.stay);
      },
      onPointerCancel: () => {
        setPressed(false);
        closeAfter(motion.tooltip.stay);
      },
    },
    /** On a wrapper round the control and its tooltip. */
    area: {
      onPointerEnter: (event: PointerEvent) => {
        // Back on the control or tooltip in time: the tooltip stays.
        if (event.pointerType === "mouse" && open && !done) {
          clearTimeout(closeTimer.current);
        }
      },
      onPointerLeave: (event: PointerEvent) => {
        if (event.pointerType !== "mouse") return;
        if (!open) clearTimeout(openTimer.current);
        else if (!done) closeAfter(motion.tooltip.stay);
      },
      onKeyDown: (event: KeyboardEvent) => {
        if (event.key === "Escape") close();
      },
    },
    /** On the control itself. */
    control: {
      "data-pressed": controlPressed || undefined,
      // A click does the control's job, so its tooltip has done its part.
      onPointerDown: (event: PointerEvent) => {
        if (event.pointerType === "mouse") close();
      },
      onPointerEnter: (event: PointerEvent) => {
        if (event.pointerType !== "mouse" || open) return;
        clearTimeout(openTimer.current);
        openTimer.current = setTimeout(() => show("mouse"), motion.tooltip.hover);
      },
      onTouchStart: (event: TouchEvent) => {
        const touch = event.touches[0];
        start.current = { x: touch.clientX, y: touch.clientY };
        openedByHold.current = false;
        setControlPressed(true);
        clearTimeout(openTimer.current);
        openTimer.current = setTimeout(() => {
          openedByHold.current = true;
          show("touch");
        }, motion.tooltip.hold);
      },
      // Moving the finger before the tooltip opens is a scroll, not a hold.
      onTouchMove: (event: TouchEvent) => {
        if (openedByHold.current) return;
        const touch = event.touches[0];
        const moved = Math.hypot(
          touch.clientX - start.current.x,
          touch.clientY - start.current.y,
        );
        if (moved <= touchSlop) return;
        clearTimeout(openTimer.current);
        setControlPressed(false);
      },
      onTouchEnd: (event: TouchEvent) => {
        clearTimeout(openTimer.current);
        setControlPressed(false);
        if (!openedByHold.current) return;
        // After a hold, letting go leaves the tooltip open to tap, and
        // doesn't trigger the control.
        if (event.cancelable) event.preventDefault();
        closeAfter(motion.tooltip.stay);
      },
      onTouchCancel: () => {
        clearTimeout(openTimer.current);
        setControlPressed(false);
        if (openedByHold.current) closeAfter(motion.tooltip.stay);
      },
      // No long-press menu: the tooltip does that job.
      onContextMenu: (event: MouseEvent) => event.preventDefault(),
    },
  };
}
