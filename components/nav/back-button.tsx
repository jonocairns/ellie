"use client";

import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";

/**
 * Round back button for the "About this site" section's header (Ellie,
 * 11 Dec 2026): the same icon-only action button as back-to-top, with the
 * chevron pointing left. Goes back a page, like the browser's back button;
 * with nothing to go back to (opened in a new tab), it goes home.
 */
export function BackButton() {
  return (
    <a
      aria-label="Back"
      className="state-layer inline-flex items-center justify-center rounded-round bg-back-to-top p-4 text-back-to-top-foreground shadow-none transition duration-fast hover:shadow-button-hover"
      href="/"
      onClick={(event) => {
        if (window.history.length > 1) {
          event.preventDefault();
          window.history.back();
        }
      }}
    >
      <ChevronUpIcon className="size-icon-large -rotate-90" />
    </a>
  );
}
