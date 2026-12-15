"use client";

import { useEffect, useState } from "react";

import { Button } from "@/components/button/button";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { HoldTip, type HoldTipDemo } from "@/components/tip/hold-tip";

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus" | "pressed";

/**
 * The round button itself: a large action button. It's a link to the top
 * of the page (`#top`), so the browser scrolls up (smoothly, unless the
 * visitor has asked for less motion) and keyboard focus moves back to the
 * top too.
 */
export function BackToTopButton({
  demo,
  tipDemo,
  tipVia,
}: {
  demo?: DemoState;
  /** Freezes the tip open, for the tip rule's demo in the style guide. */
  tipDemo?: HoldTipDemo;
  tipVia?: "mouse" | "touch";
}) {
  return (
    // Its tip opens above: it sits at the bottom of the screen.
    <HoldTip
      demo={tipDemo}
      disabled={demo !== undefined}
      label="Jump to top"
      side="top"
      via={tipVia}
    >
      <Button
        asChild
        // Bigger on phones (Ellie, 15 Dec 2026), same arrow-to-button ratio.
        className="size-action-xlarge [&_svg]:size-icon-large tablet:size-action-large tablet:[&_svg]:size-icon-medium"
        demo={demo}
        floating
        size="large"
        variant="action"
      >
        <a aria-label="Jump to top" href="#top" tabIndex={tipDemo ? -1 : undefined}>
          <ChevronUpIcon />
        </a>
      </Button>
    </HoldTip>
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
