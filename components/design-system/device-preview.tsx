"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";

import { ModeLabel, TileLabel } from "@/components/design-system/mode-pair";
import { borderWidth } from "@/tokens/tokens";

const devices = {
  phone: { name: "Phone", icon: Smartphone },
  tablet: { name: "Tablet", icon: Tablet },
  desktop: { name: "Desktop", icon: Monitor },
};

/**
 * Shows a real page at a real device width, scaled down to fit, so the
 * layout switches exactly as it would on that device. It's live: you can
 * hover, click and tab inside it. Labelled inside its tile with a
 * device icon and the width (bottom left) and the mode it's showing,
 * which follows the site's (bottom right; Ellie, 15 Dec 2026).
 */
export function DevicePreview({
  src,
  device,
  width,
  height,
}: {
  src: string;
  device: keyof typeof devices;
  /** Device width and height in px, before scaling. */
  width: number;
  height: number;
}) {
  const { name, icon: Icon } = devices[device];
  const title = `${name} preview, ${width}px`;
  // The mode is only known in the browser.
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const box = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  return (
    // Never wider than the device itself (plus its border; Ellie, 15 Dec
    // 2026): a phone preview stays phone-sized on a wide screen.
    <figure
      className="overflow-hidden rounded-medium border border-border bg-background shadow-low"
      style={{ maxWidth: width + 2 * borderWidth.thin }}
    >
      <div ref={box} style={{ height: height * scale }}>
        <iframe
          className="origin-top-left bg-background"
          loading="lazy"
          src={src}
          style={{ width, height, transform: `scale(${scale})` }}
          title={title}
        />
      </div>
      <figcaption className="flex items-center justify-between gap-4 border-border border-t px-6 py-2">
        <TileLabel icon={<Icon aria-hidden="true" />}>
          <span className="sr-only">{name}, </span>
          {width}px
        </TileLabel>
        {mounted && (resolvedTheme === "light" || resolvedTheme === "dark") ? (
          <ModeLabel mode={resolvedTheme} />
        ) : null}
      </figcaption>
    </figure>
  );
}
