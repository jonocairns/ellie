"use client";

import { type RefObject, useEffect } from "react";

/**
 * Closes a menu the way people expect: Escape (and focus goes back to the
 * button that opened it), a click or tap outside, or keyboard focus moving
 * somewhere else on the page.
 */
export function useDismiss({
  open,
  close,
  container,
  trigger,
}: {
  open: boolean;
  close: () => void;
  container: RefObject<HTMLElement | null>;
  trigger: RefObject<HTMLElement | null>;
}) {
  useEffect(() => {
    if (!open) return;
    const inside = (target: EventTarget | null) =>
      target instanceof Node && Boolean(container.current?.contains(target));

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      trigger.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!inside(event.target)) close();
    };
    const onFocusIn = (event: FocusEvent) => {
      if (!inside(event.target)) close();
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, [open, close, container, trigger]);
}
