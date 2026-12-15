"use client";

import { type ReactNode, useEffect, useMemo, useState } from "react";

import { LocalModeContext, type Mode } from "@/components/theme/local-mode";

/** Sent to the preview's panel when the switch inside the preview is used. */
export const frameModeEvent = "frame-mode";

function paint(mode: Mode) {
  const root = document.documentElement;
  root.classList.remove("light", "dark");
  root.classList.add(mode);
  root.style.colorScheme = mode;
}

/**
 * Keeps a page shown inside a device preview in its panel's mode (the
 * frame's `data-mode`), which can differ from the site's. A switch inside
 * the preview (e.g. in the nav) flips that panel only. Opened on its own,
 * outside a preview, the page follows the site as usual.
 */
export function FrameMode({ children }: { children: ReactNode }) {
  const [frame, setFrame] = useState<HTMLElement | null>(null);
  const [mode, setMode] = useState<Mode>();

  useEffect(() => {
    const element = window.frameElement as HTMLElement | null;
    if (!element) return;
    setFrame(element);
    const read = () => {
      const next = element.dataset.mode as Mode | undefined;
      if (!next) return;
      // Straight away, so it's part of the panel's own cross-fade.
      paint(next);
      setMode(next);
    };
    read();
    const observer = new MutationObserver(read);
    observer.observe(element, { attributeFilter: ["data-mode"] });
    return () => observer.disconnect();
  }, []);

  // The theme provider paints the site's mode when the page loads; this
  // runs after it.
  useEffect(() => {
    if (mode) paint(mode);
  }, [mode]);

  const value = useMemo(
    () =>
      frame
        ? {
            mode,
            setMode: (next: Mode) => {
              paint(next);
              setMode(next);
              frame.dispatchEvent(new CustomEvent(frameModeEvent, { detail: next }));
            },
          }
        : null,
    [frame, mode],
  );

  return <LocalModeContext value={value}>{children}</LocalModeContext>;
}
