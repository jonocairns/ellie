"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
  type RefObject,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { spacing } from "@/tokens/tokens";

export type StateTableRow = {
  name: string;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
  /** One picture per state, or null if this type never has it. */
  cells: ReactNode[];
};

/** The biggest the pictures get, next to the real thing. */
const pictureScale = 0.75;
/**
 * Two states never sit closer than spacing 4 (Ellie, 15 Dec 2026). The
 * extra step is slack: small text doesn't shrink perfectly evenly.
 */
const gap = spacing["4"] + spacing["1"];

/**
 * How many states fit beside the type column, worked out from the
 * longest button rather than set screen widths, so it stays right when
 * buttons are added. If even two don't fit, the pictures shrink.
 */
function useFit(count: number) {
  const table = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ shown: number; scale: number }>();

  useEffect(() => {
    const el = table.current;
    if (!el) return;
    const measure = () => {
      // Computed widths are the real ones, before the pictures' scale.
      const longest = Math.max(
        ...Array.from(el.querySelectorAll("td button"), (button) =>
          Number.parseFloat(getComputedStyle(button).width),
        ),
      );
      const roomy = longest * pictureScale + gap;
      const width = el.clientWidth;
      const full = width - spacing["24"] - spacing["16"] >= roomy * count;
      const space = width - spacing["24"];
      const shown = full
        ? count
        : Math.max(2, Math.min(count - 1, Math.floor(space / roomy)));
      setFit({
        shown,
        scale: full
          ? pictureScale
          : Math.min(pictureScale, (space / shown - gap) / longest),
      });
    };
    // Only when the width changes: the pictures' size changes the table's
    // height, so measuring on every change would go round in circles.
    let width = 0;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth === width) return;
      width = el.clientWidth;
      measure();
    });
    observer.observe(el);
    let gone = false;
    document.fonts.ready.then(() => {
      if (!gone) measure();
    });
    return () => {
      gone = true;
      observer.disconnect();
    };
  }, [count]);

  return { table, fit };
}

/**
 * Moves the table one state at a time, by swipe, chevron or arrow keys
 * (Ellie, 15 Dec 2026). A swipe works anywhere across the table and
 * follows the finger, but never goes past the next state.
 */
function useSteps(table: RefObject<HTMLDivElement | null>) {
  const scroller = useRef<HTMLElement>(null);
  const seen = useRef<HTMLSpanElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  /** Where a move in progress is heading, so quick swipes add up. */
  const goal = useRef<number | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dragging = useRef(false);

  const column = useCallback(
    () =>
      scroller.current?.querySelector("thead th")?.getBoundingClientRect().width || 1,
    [],
  );

  const last = useCallback(() => {
    const el = scroller.current;
    return el ? Math.round((el.scrollWidth - el.clientWidth) / column()) : 0;
  }, [column]);

  const current = useCallback(
    () => goal.current ?? Math.round((scroller.current?.scrollLeft ?? 0) / column()),
    [column],
  );

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // A little slack: widths are rarely whole pixels.
    setAtEnd(el.scrollLeft > (last() - 0.1) * column());
    if (seen.current)
      seen.current.style.transform = `translateX(${(el.scrollLeft / el.scrollWidth) * (table.current?.clientWidth ?? 0)}px)`;
  }, [column, last, table]);

  const settle = useCallback(() => {
    goal.current = null;
    scroller.current?.style.removeProperty("scroll-snap-type");
  }, []);

  const waitToSettle = useCallback(() => {
    clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      if (!dragging.current) settle();
    }, 150);
  }, [settle]);

  const go = useCallback(
    (step: number) => {
      const el = scroller.current;
      if (!el) return;
      goal.current = Math.max(0, Math.min(last(), step));
      // Snapping would fight the move; it comes back once it settles.
      el.style.scrollSnapType = "none";
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({
        left: goal.current * column(),
        behavior: calm ? "auto" : "smooth",
      });
      waitToSettle();
    },
    [column, last, waitToSettle],
  );

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    const inner = el.querySelector("table");
    if (inner) observer.observe(inner);
    return () => {
      observer.disconnect();
      clearTimeout(idle.current);
    };
  }, [update]);

  // Added by hand, because React's touchmove can't stop the page
  // scrolling. The first few pixels decide whether it's a swipe or a page
  // scroll; after that it can't change its mind, so a thumb's natural arc
  // doesn't cancel it.
  useEffect(() => {
    const area = table.current;
    const el = scroller.current;
    if (!area || !el) return;
    let drag: {
      x: number;
      y: number;
      began: number;
      from: number;
      left: number;
      moved: number;
      swiping: boolean;
    } | null = null;

    const start = (event: TouchEvent) => {
      const touch = event.touches[0];
      drag =
        event.touches.length > 1 || last() === 0
          ? null
          : {
              x: touch.clientX,
              y: touch.clientY,
              began: event.timeStamp,
              from: current(),
              left: el.scrollLeft,
              moved: 0,
              swiping: false,
            };
    };
    const move = (event: TouchEvent) => {
      if (!drag) return;
      const across = event.touches[0].clientX - drag.x;
      const down = event.touches[0].clientY - drag.y;
      if (!drag.swiping) {
        if (Math.max(Math.abs(across), Math.abs(down)) < spacing["1"]) return;
        if (Math.abs(across) < Math.abs(down) * 0.8) {
          drag = null;
          return;
        }
        drag.swiping = true;
        dragging.current = true;
        el.style.scrollSnapType = "none";
      }
      if (event.cancelable) event.preventDefault();
      drag.moved = across;
      const home = drag.from * column();
      el.scrollLeft = Math.max(
        home - column(),
        Math.min(home + column(), drag.left - across),
      );
    };
    const end = (event: TouchEvent) => {
      const done = drag;
      drag = null;
      dragging.current = false;
      if (!done?.swiping) return;
      const distance = Math.abs(done.moved);
      const speed = distance / (event.timeStamp - done.began);
      // Far enough, or a quick flick; otherwise it springs back.
      const counts =
        distance > column() / 6 || (distance > spacing["2"] && speed > 0.25);
      go(counts ? done.from - Math.sign(done.moved) : done.from);
    };

    area.addEventListener("touchstart", start, { passive: true });
    area.addEventListener("touchmove", move, { passive: false });
    area.addEventListener("touchend", end);
    area.addEventListener("touchcancel", end);
    return () => {
      area.removeEventListener("touchstart", start);
      area.removeEventListener("touchmove", move);
      area.removeEventListener("touchend", end);
      area.removeEventListener("touchcancel", end);
    };
  }, [column, current, go, last, table]);

  return {
    atEnd,
    seen,
    next: () => go(current() + 1),
    scrollerProps: {
      ref: scroller,
      onScroll: () => {
        update();
        waitToSettle();
      },
      onWheel: settle,
      onKeyDown: (event: KeyboardEvent) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
        if (!step) return;
        event.preventDefault();
        go(current() + step);
      },
    },
  };
}

/** The real height of the row's button, true for the screen you're on. */
function RealHeight() {
  const label = useRef<HTMLSpanElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const measure = () => {
      const button = label.current?.closest("tr")?.querySelector("td button");
      // The computed height is the real one, before the picture's scale.
      if (button)
        setHeight(Math.round(Number.parseFloat(getComputedStyle(button).height)));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <span className="state-table-height type-x-small text-muted-foreground" ref={label}>
      {height ? `${height}px high` : " "}
    </span>
  );
}

const titleStyle = "type-x-small font-semibold uppercase text-muted-foreground";

/**
 * Types down, states across, as pictures: smaller than the real thing,
 * and they can't be hovered or reached (Ellie, 15 Dec 2026; she approved
 * it from a prototype). The layout is `.state-table` in app/globals.css.
 *
 * The types sit in a tinted column that stays at the left. With room for
 * every state it's an ordinary table. With less, as many states show as
 * fit, never fewer than two: the right edge fades, a chevron hints at
 * more, and a bar along the bottom shows how far along you are. Type
 * names wrap before the states get squeezed.
 */
export function StateTable({
  label,
  states,
  rows,
}: {
  /** What it shows, for screen readers, e.g. "Button states". */
  label: string;
  states: readonly string[];
  rows: StateTableRow[];
}) {
  const { table, fit } = useFit(states.length);
  const { atEnd, next, scrollerProps, seen } = useSteps(table);

  return (
    <div
      className="state-table relative"
      data-compact={(fit && fit.shown < states.length) || undefined}
      data-end={atEnd || undefined}
      ref={table}
      style={
        {
          "--count": states.length,
          "--shown": fit?.shown,
          "--scale": fit?.scale,
        } as CSSProperties
      }
    >
      <section
        aria-label={label}
        className="state-table-scroller"
        // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard move it along.
        tabIndex={0}
        {...scrollerProps}
      >
        <table>
          <thead>
            <tr>
              <td />
              {states.map((state) => (
                <th className={titleStyle} key={state} scope="col">
                  {state}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ name, onBand, cells }) => (
              <tr data-band={onBand} key={name}>
                <th scope="row">
                  <span className={titleStyle}>{name}</span>
                  <RealHeight />
                </th>
                {cells.map((cell, index) => (
                  <td key={states[index]}>
                    {cell ? (
                      <div className="state-table-picture" inert>
                        {cell}
                      </div>
                    ) : (
                      <span className="type-small text-muted-foreground">
                        <span aria-hidden="true">–</span>
                        <span className="sr-only">
                          Never {states[index].toLowerCase()}
                        </span>
                      </span>
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      {/* A hint more than a button, so no tip, and hidden from the keyboard
          and screen readers: arrow keys move the table, and every state is
          read out. Tapping it still helps anyone who can't swipe. */}
      <button
        aria-hidden="true"
        className="state-table-hint text-muted-foreground"
        onClick={next}
        tabIndex={-1}
        type="button"
      >
        <ChevronUpIcon className="size-icon-x-small rotate-90" />
      </button>
      <div aria-hidden="true" className="state-table-track">
        <span ref={seen} />
      </div>
    </div>
  );
}
