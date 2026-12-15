"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { ExamplePanel } from "@/components/design-system/example-panel";
import { frameModeEvent } from "@/components/design-system/frame-mode";
import { type Mode, useLocalMode } from "@/components/theme/local-mode";
import { borderWidth } from "@/tokens/tokens";

const devices = {
  phone: { name: "Phone", icon: Smartphone },
  tablet: { name: "Tablet", icon: Tablet },
  desktop: { name: "Desktop", icon: Monitor },
};

/** The page itself, in its panel's mode, scaled down to fit. */
function Frame({
  src,
  title,
  width,
  height,
}: {
  src: string;
  title: string;
  width: number;
  height: number;
}) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const local = useLocalMode();

  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / width));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [width]);

  // The switch inside the page (e.g. in its nav) was used.
  useEffect(() => {
    const element = frame.current;
    if (!element || !local) return;
    const follow = (event: Event) => local.setMode((event as CustomEvent<Mode>).detail);
    element.addEventListener(frameModeEvent, follow);
    return () => element.removeEventListener(frameModeEvent, follow);
  }, [local]);

  return (
    <div ref={box} style={{ height: height * scale }}>
      <iframe
        className="origin-top-left bg-background"
        data-mode={local?.mode}
        loading="lazy"
        ref={frame}
        src={src}
        style={{ width, height, transform: `scale(${scale})` }}
        title={title}
      />
    </div>
  );
}

/**
 * Shows a real page at a real device width, scaled down to fit, so the
 * layout switches exactly as it would on that device. It's live: you can
 * hover, click and tab inside it. Labelled in its panel with a device
 * icon and the width (bottom left; Ellie, 15 Dec 2026).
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

  return (
    <ExamplePanel
      caption={
        <span className="type-small flex items-center gap-2 text-foreground opacity-watermark">
          <Icon aria-hidden="true" className="size-icon-small" />
          <span className="sr-only">{name}, </span>
          {width}px
        </span>
      }
      className="overflow-hidden rounded-t-large"
      label={title}
      // Never wider than the device itself (plus its border; Ellie, 15 Dec
      // 2026): a phone preview stays phone-sized on a wide screen.
      maxWidth={width + 2 * borderWidth.thin}
    >
      <Frame height={height} src={src} title={title} width={width} />
    </ExamplePanel>
  );
}
