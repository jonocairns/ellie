"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

import { ModeLabel } from "@/components/design-system/mode-pair";

/** "Light mode" or "Dark mode", for tiles that follow the site's mode. */
export function SiteModeLabel() {
  // The mode is only known in the browser.
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return mounted && (resolvedTheme === "light" || resolvedTheme === "dark") ? (
    <ModeLabel mode={resolvedTheme} />
  ) : null;
}
