"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * About this site pages open scrolled to the very top (Ellie, 14 Dec
 * 2026). Next.js scrolls only to the top of the page's content, which
 * leaves it just under the header; this runs after that and goes the rest
 * of the way. Links to a section (with a #) are left alone.
 */
export function ArriveAtTop() {
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: runs on each new page.
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
