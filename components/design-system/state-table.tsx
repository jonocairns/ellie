"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { Button } from "@/components/button/button";
import { Eyebrow } from "@/components/eyebrow/eyebrow";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { HoldTip } from "@/components/tip/hold-tip";
import { spacing } from "@/tokens/tokens";

export type StateTableRow = {
  name: string;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
  /** One picture per state, or null if this type never has it. */
  cells: ReactNode[];
};

/**
 * Moves the table one state at a time, by swipe, chevron or arrow keys
 * (Ellie, 15 Dec 2026). A swipe follows the finger but never goes past
 * the next state, however long or fast it is.
 */
function useSteps() {
  const scroller = useRef<HTMLElement>(null);
  const [atEnd, setAtEnd] = useState(false);
  /** Where a move in progress is heading, so quick taps add up. */
  const goal = useRef<number | null>(null);
  const idle = useRef<ReturnType<typeof setTimeout>>(undefined);
  const drag = useRef<{
    id: number;
    x: number;
    from: number;
    left: number;
    moved: number;
  } | null>(null);

  const column = useCallback(
    () =>
      scroller.current?.querySelector("thead th")?.getBoundingClientRect().width || 1,
    [],
  );
  const last = useCallback(() => {
    const el = scroller.current;
    return el ? Math.round((el.scrollWidth - el.clientWidth) / column()) : 0;
  }, [column]);
  const current = () =>
    goal.current ?? Math.round((scroller.current?.scrollLeft ?? 0) / column());

  const update = useCallback(() => {
    const el = scroller.current;
    // Half a column of slack: widths are rarely whole pixels.
    if (el) setAtEnd(el.scrollLeft > (last() - 0.5) * column());
  }, [column, last]);

  const settle = () => {
    goal.current = null;
    scroller.current?.style.removeProperty("scroll-snap-type");
  };

  const go = (step: number) => {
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
  };

  const waitToSettle = () => {
    clearTimeout(idle.current);
    idle.current = setTimeout(() => {
      if (!drag.current) settle();
    }, 150);
  };

  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => {
      observer.disconnect();
      clearTimeout(idle.current);
    };
  }, [update]);

  const drop = (event: PointerEvent) => {
    if (event.pointerId !== drag.current?.id) return;
    const { from, moved } = drag.current;
    drag.current = null;
    if (Math.abs(moved) < spacing["2"]) return;
    // A small nudge springs back to where it was.
    go(Math.abs(moved) < spacing["6"] ? from : from - Math.sign(moved));
  };

  return {
    atEnd,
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
      onPointerDown: (event: PointerEvent) => {
        if (event.pointerType === "mouse" || !event.isPrimary) return;
        drag.current = {
          id: event.pointerId,
          x: event.clientX,
          from: current(),
          left: scroller.current?.scrollLeft ?? 0,
          moved: 0,
        };
      },
      onPointerMove: (event: PointerEvent) => {
        const el = scroller.current;
        if (!el || event.pointerId !== drag.current?.id) return;
        drag.current.moved = event.clientX - drag.current.x;
        const { from, left, moved } = drag.current;
        if (Math.abs(moved) < spacing["2"]) return;
        el.style.scrollSnapType = "none";
        el.scrollLeft = Math.max(
          (from - 1) * column(),
          Math.min((from + 1) * column(), left - moved),
        );
      },
      onPointerUp: drop,
      onPointerCancel: drop,
    },
  };
}

/** The pictures' usual scale; the same as `.state-table-picture`. */
const pictureScale = 0.75;

/**
 * How many states fit, worked out from the longest button rather than
 * set screen widths, so it stays right when buttons are added.
 */
function useFit(count: number) {
  const table = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ compact: boolean; small: boolean; shown?: number }>({
    compact: false,
    small: false,
  });

  useEffect(() => {
    const el = table.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      const longest = Math.max(
        ...Array.from(el.querySelectorAll("td button"), (button) =>
          Number.parseFloat(getComputedStyle(button).width),
        ),
      );
      const picture = longest * pictureScale;
      const roomy = picture + spacing["4"];
      // The fade on the right, or the full table's sides: the same width.
      const space = el.clientWidth - spacing["16"];
      const shown = Math.max(2, Math.min(count - 1, Math.floor(space / roomy)));
      setFit({
        // The names take about one more column.
        compact: space / (count + 1) < roomy,
        small: space / shown < picture,
        shown,
      });
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [count]);

  return { table, ...fit };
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
    <span className="type-small block font-regular text-muted-foreground" ref={label}>
      {height ? `${height}px high` : " "}
    </span>
  );
}

/**
 * Types down, states across, as pictures: smaller than the real thing,
 * and they can't be hovered or reached (Ellie, 15 Dec 2026). The layout
 * is `.state-table` in app/globals.css:
 *
 * - Room for every state: an ordinary table, names on the left.
 * - Less room: as many states as fit, never fewer than two. Each name is
 *   an orange label that stays under whichever button is on the left.
 *   The right edge fades and a chevron shows while there's more; a swipe
 *   or a tap on the chevron moves along by one state.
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
  const { table, compact, small, shown } = useFit(states.length);
  const { atEnd, next, scrollerProps } = useSteps();

  return (
    <div
      className="state-table relative"
      data-compact={compact || undefined}
      data-small={small || undefined}
      ref={table}
    >
      <section
        aria-label={label}
        className="state-table-scroller relative overflow-x-auto rounded-large"
        data-end={atEnd || undefined}
        // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard move it along.
        tabIndex={0}
        style={{ "--shown": shown } as CSSProperties}
        {...scrollerProps}
      >
        <table>
          <thead>
            <tr>
              <td className="state-table-full" />
              {states.map((state) => (
                <th
                  className="type-x-small font-semibold uppercase text-muted-foreground"
                  key={state}
                  scope="col"
                >
                  {state}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ name, onBand, cells }) => (
              <tr data-band={onBand} key={name}>
                <th scope="row">
                  <span className="state-table-full">
                    <span className="type-small block whitespace-nowrap font-semibold">
                      {name}
                    </span>
                    <RealHeight />
                  </span>
                  <span className={`state-table-label ${onBand ? "dark" : ""}`}>
                    <Eyebrow as="span" highlight size="small">
                      {name}
                    </Eyebrow>
                  </span>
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
      <HoldTip className="state-table-next absolute" label="Next state">
        <Button
          aria-label="Next state"
          className="bg-background text-accent"
          onClick={next}
          size="large"
          variant="quiet"
        >
          <ChevronUpIcon className="size-icon-small rotate-90" />
        </Button>
      </HoldTip>
    </div>
  );
}
