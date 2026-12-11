"use client";

import { useRouter } from "next/navigation";
import { type MouseEvent, useCallback, useEffect, useRef, useState } from "react";

import { motion } from "@/tokens/tokens";

/**
 * Choosing a page in a nav drawer (Ellie, 4 Dec 2026, matching her Framer
 * build): the item's line first grows from hover to full height; only
 * when that has finished does the page change and the drawer start to
 * close. The drawer lives in the shared header, so its closing animation
 * carries on smoothly while the new page loads behind it.
 *
 * Phone and tablet menus (`instant`, Ellie, 11 Dec 2026): no wait. The
 * tapped item turns orange at once and the drawer starts closing in the
 * same moment, so the tap feels immediate.
 *
 * With reduced motion switched on, it goes straight to the page.
 * Ctrl/Cmd-click and middle-click still open a new tab as normal.
 */
export function useSelectThenNavigate(close: () => void, { instant = false } = {}) {
  const router = useRouter();
  const [selecting, setSelecting] = useState<string | null>(null);
  const timers = useRef<Array<ReturnType<typeof setTimeout>>>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const select = useCallback(
    (href: string, event?: MouseEvent) => {
      if (event) {
        const newTab =
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey;
        if (event.defaultPrevented || newTab) return;
        event.preventDefault();
      }
      const reduced =
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
      const lineTime = reduced || instant ? 0 : motion.duration.fast;
      const drawerTime = instant
        ? motion.patterns.drawer.duration
        : motion.patterns.dropdown.duration;
      setSelecting(href);
      timers.current.push(
        setTimeout(() => {
          close();
          router.push(href);
        }, lineTime),
        // Keep the line full until the drawer has faded away.
        setTimeout(() => setSelecting(null), lineTime + drawerTime),
      );
    },
    [close, router, instant],
  );

  return { selecting, select };
}
