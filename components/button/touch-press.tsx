"use client";

import { useEffect } from "react";

/** How far a finger can drift before it's a scroll, in px (a browser default). */
const touchSlop = 10;

/**
 * Marks whatever a finger is pressing (`data-pressed`), so every button and
 * card shows its pressed look on phones, which don't reliably say so in CSS.
 * Once per page, in the root layout. Controls with a tooltip are left out:
 * `useTooltip` does the same for them.
 */
export function TouchPress() {
  useEffect(() => {
    let pressed: Element | null = null;
    let start = { x: 0, y: 0 };
    const release = () => {
      pressed?.removeAttribute("data-pressed");
      pressed = null;
    };
    const press = (event: TouchEvent) => {
      release();
      const target = event.target instanceof Element ? event.target : null;
      pressed = target?.closest(".press-shrink:not(.tooltip-control)") ?? null;
      pressed?.setAttribute("data-pressed", "");
      start = { x: event.touches[0].clientX, y: event.touches[0].clientY };
    };
    const move = (event: TouchEvent) => {
      const { clientX, clientY } = event.touches[0];
      if (Math.hypot(clientX - start.x, clientY - start.y) > touchSlop) release();
    };
    const listeners = new AbortController();
    const options = { passive: true, signal: listeners.signal };
    document.addEventListener("touchstart", press, options);
    document.addEventListener("touchmove", move, options);
    document.addEventListener("touchend", release, options);
    document.addEventListener("touchcancel", release, options);
    return () => {
      listeners.abort();
      release();
    };
  }, []);
  return null;
}
