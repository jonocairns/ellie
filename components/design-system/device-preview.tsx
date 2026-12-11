"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Shows a real page at a real device width, scaled down to fit, so the
 * layout switches exactly as it would on that device. It's live: you can
 * hover, click and tab inside it.
 */
export function DevicePreview({
  src,
  name,
  width,
  height,
}: {
  src: string;
  /** Device name, e.g. "Phone". */
  name: string;
  /** Device width and height in px, before scaling. */
  width: number;
  height: number;
}) {
  const title = `${name}, ${width}px`;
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
    <figure className="grid gap-2">
      <div
        className="overflow-hidden rounded-medium border border-border shadow-low"
        ref={box}
        style={{ height: height * scale }}
      >
        <iframe
          className="origin-top-left bg-background"
          loading="lazy"
          src={src}
          style={{ width, height, transform: `scale(${scale})` }}
          title={title}
        />
      </div>
      <figcaption className="type-small text-muted-foreground">{title}</figcaption>
    </figure>
  );
}
