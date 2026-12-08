"use client";

import { useEffect } from "react";

/** Design system previews only: opens the page scrolled to the bottom. */
export function ScrollToEnd() {
  useEffect(() => {
    window.scrollTo({
      top: document.documentElement.scrollHeight,
      behavior: "instant",
    });
  }, []);
  return null;
}
