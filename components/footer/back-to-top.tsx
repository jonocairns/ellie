"use client";

import { useEffect, useState } from "react";

import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { cn } from "@/lib/utils";

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus";

/**
 * The round button itself: an icon-only action button (state layer and
 * shadow on hover, no shadow at rest). It's a link to the top of the page
 * (`#top`), so the browser scrolls up (smoothly, unless the visitor has
 * asked for less motion) and keyboard focus moves back to the top too.
 */
export function BackToTopButton({ demo }: { demo?: DemoState }) {
  return (
    <a
      aria-label="Back to top"
      className={cn(
        "state-layer inline-flex items-center justify-center rounded-round bg-back-to-top p-4 text-back-to-top-foreground shadow-none transition duration-fast",
        "hover:shadow-button-hover data-[demo=hover]:shadow-button-hover",
      )}
      data-demo={demo}
      href="#top"
    >
      <ChevronUpIcon className="size-icon-large" />
    </a>
  );
}

/**
 * Floats in the bottom-right corner. It rises into view once you've
 * scrolled down a full screen, and sinks away again near the top (`rise`
 * motion pattern). While hidden it can't be clicked or reached with the
 * keyboard.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function update() {
      setVisible(window.scrollY >= window.innerHeight);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      className="float-corner z-30"
      data-rise
      data-visible={visible || undefined}
      inert={!visible}
    >
      <BackToTopButton />
    </div>
  );
}
