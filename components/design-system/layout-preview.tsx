"use client";

import { Monitor, Smartphone, Tablet } from "lucide-react";
import { type ReactNode, useEffect, useRef, useState } from "react";

import { ExamplePanel } from "@/components/design-system/example-panel";
import { frameModeEvent } from "@/components/design-system/frame-mode";
import { Select } from "@/components/select/select";
import { type Mode, useLocalMode } from "@/components/theme/local-mode";
import { breakpoints } from "@/tokens/tokens";

const layouts = ["desktop", "tablet", "phone"] as const;
export type Layout = (typeof layouts)[number];

/** The screen width each layout is drawn at, in px: a typical device. */
const drawnWidth: Record<Layout, number> = { desktop: 1440, tablet: 1000, phone: 390 };

const option = (icon: ReactNode, name: string, range: string) => (
  <span className="inline-flex items-center gap-2 whitespace-nowrap [&_svg]:size-icon-small">
    {icon}
    <span className="sr-only">{name}, </span>
    {range}
  </span>
);

/** Each layout's device icon and the screen widths it covers. */
const layoutOptions: Record<Layout, ReactNode> = {
  desktop: option(
    <Monitor aria-hidden="true" />,
    "Desktop",
    `${breakpoints.desktop}px and up`,
  ),
  tablet: option(
    <Tablet aria-hidden="true" />,
    "Tablet",
    `${breakpoints.tablet}–${breakpoints.desktop - 1}px`,
  ),
  phone: option(
    <Smartphone aria-hidden="true" />,
    "Phone",
    `Up to ${breakpoints.tablet - 1}px`,
  ),
};

/** The layout of the screen you're on; only known in the browser. */
function useScreenLayout() {
  const [layout, setLayout] = useState<Layout>();
  useEffect(() => {
    const desktop = window.matchMedia(`(min-width: ${breakpoints.desktop}px)`);
    const tablet = window.matchMedia(`(min-width: ${breakpoints.tablet}px)`);
    const read = () =>
      setLayout(desktop.matches ? "desktop" : tablet.matches ? "tablet" : "phone");
    read();
    desktop.addEventListener("change", read);
    tablet.addEventListener("change", read);
    return () => {
      desktop.removeEventListener("change", read);
      tablet.removeEventListener("change", read);
    };
  }, []);
  return layout;
}

/** A real page at a real device width, in its panel's mode, scaled down
 *  if the panel is narrower. */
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
    // Narrower than its panel: it stands on a slightly darker ground.
    <div className="bg-surface-subtle">
      <div
        className="mx-auto overflow-hidden"
        ref={box}
        style={{ height: height * scale, maxWidth: width }}
      >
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
    </div>
  );
}

/**
 * An example panel with a "Select layout width" dropdown (Ellie, 16 Dec
 * 2026). It opens in the layout of the screen you're on and, until you
 * choose, follows the window. The layout isn't known on the server.
 */
export function LayoutPanel({
  label,
  children,
}: {
  /** What it shows, for screen readers, e.g. "Testimonials". */
  label: string;
  /** Also told whether it's the layout of the screen you're on. */
  children: (layout: Layout | undefined, isScreen: boolean) => ReactNode;
}) {
  const screen = useScreenLayout();
  const [chosen, setChosen] = useState<Layout>();
  // The list opens inside the panel, so it takes the panel's mode.
  const [bar, setBar] = useState<HTMLDivElement | null>(null);
  const layout = chosen ?? screen;

  return (
    <ExamplePanel label={`${label} layout`} wide>
      <div
        className="relative grid border-border border-b px-6 py-3 tablet:px-8"
        ref={setBar}
      >
        <Select
          container={bar}
          label="Select layout width"
          onChange={setChosen}
          optionContent={layoutOptions}
          options={layouts}
          value={layout ?? "desktop"}
        />
      </div>
      {children(layout, layout === screen)}
    </ExamplePanel>
  );
}

/**
 * One layout example for a component that changes with the screen (Ellie,
 * 16 Dec 2026), in a `LayoutPanel`. The example is a real page at a real
 * device width, so it's live: you can hover, click and tab inside it.
 */
export function LayoutPreview({
  label,
  src,
  heights,
}: {
  /** What it shows, for screen readers, e.g. "Testimonials". */
  label: string;
  /** The page to show, or one per layout (e.g. with a menu open). */
  src: string | Record<Layout, string>;
  /** Device height in px for each layout, before scaling. */
  heights: Record<Layout, number>;
}) {
  return (
    <LayoutPanel label={label}>
      {(layout) =>
        layout ? (
          <Frame
            height={heights[layout]}
            // A fresh page each time, so a menu or scroll position starts right.
            key={layout}
            src={typeof src === "string" ? src : src[layout]}
            title={`${label}, ${layout} layout`}
            width={drawnWidth[layout]}
          />
        ) : null
      }
    </LayoutPanel>
  );
}
