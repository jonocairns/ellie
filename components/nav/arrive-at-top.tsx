"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Every page opens scrolled to the very top (Ellie, 14 Dec 2026; About
 * this site only until then). Next.js scrolls only to the top of the
 * page's content, which leaves it just under the header (a header's height down);
 * this runs after that and goes the rest of the way, at once rather than
 * smoothly. Links to a section (with a #) are left alone, and so are the
 * browser's back and forward buttons, which return to where you were.
 */
export function ArriveAtTop() {
  const pathname = usePathname();
  const fromHistory = useRef(false);

  useEffect(() => {
    const remember = () => {
      fromHistory.current = true;
    };
    window.addEventListener("popstate", remember);
    return () => window.removeEventListener("popstate", remember);
  }, []);

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on each new page.
  useEffect(() => {
    if (fromHistory.current) {
      fromHistory.current = false;
      return;
    }
    if (!window.location.hash)
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return null;
}
