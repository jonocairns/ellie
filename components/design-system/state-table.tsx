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

import { Button } from "@/components/button/button";
import { StatePointer } from "@/components/design-system/state-pointer";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { Tooltip } from "@/components/tooltip/tooltip";
import { motion, spacing } from "@/tokens/tokens";

export type StateTableRow = {
  name: string;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
  /** Lines the pictures up at the top, for ones of different heights. */
  top?: boolean;
  /** One picture per state, a few words if there's
   *  nothing to show, or null if this type never has it. */
  cells: ReactNode[];
};

/**
 * Two states never sit closer than spacing 4 (Ellie, 15 Dec 2026). The
 * extra step is slack: small text doesn't shrink perfectly evenly.
 */
const gap = spacing["4"] + spacing["1"];

/**
 * How many states fit beside the type column, worked out from the
 * widest picture rather than set screen widths, so it stays right when
 * types are added. If even two don't fit, the pictures shrink.
 */
function useFit(count: number, pictureScale: number) {
  const table = useRef<HTMLDivElement>(null);
  const [fit, setFit] = useState<{ shown: number; scale: number }>();

  useEffect(() => {
    const el = table.current;
    if (!el) return;
    const measure = () => {
      // Computed widths are the real ones, before the pictures' scale.
      const longest = Math.max(
        ...Array.from(el.querySelectorAll(".state-table-picture > *"), (picture) =>
          Number.parseFloat(getComputedStyle(picture).width),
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
  }, [count, pictureScale]);

  return { table, fit };
}

/** A state's share of the way that counts as a swipe, however slow. */
const farEnough = 1 / 6;
/** The speed, in px per ms, that counts as a flick, however short. */
const flickSpeed = 0.25;
/** The furthest the states give when there's nothing more to show. */
const maxNudge = spacing["12"];

/** Gives less and less the further it's pulled, like elastic. */
const stretch = (pull: number) =>
  (Math.sign(pull) * maxNudge * Math.abs(pull)) / (Math.abs(pull) + 2 * maxNudge);

/**
 * Moves the table one state at a time, by swipe, chevron or arrow keys
 * (Ellie, 15 and 16 Dec 2026). A swipe works anywhere across the table
 * and follows the finger, but never goes past the next state. On letting
 * go, the table carries on at the finger's speed and eases to a stop. At
 * either end the states give a little and spring back: there's no more.
 */
function useSteps(table: RefObject<HTMLDivElement | null>) {
  const scroller = useRef<HTMLElement>(null);
  const heads = useRef<HTMLDivElement>(null);
  const seen = useRef<HTMLSpanElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  /** Where a move in progress is heading, so quick swipes add up. */
  const goal = useRef<number | null>(null);
  const frame = useRef(0);
  const nudge = useRef(0);

  const column = useCallback(
    () =>
      scroller.current?.querySelector("tbody td")?.getBoundingClientRect().width || 1,
    [],
  );

  const last = useCallback(() => {
    const el = scroller.current;
    const full = el?.querySelector("table")?.offsetWidth ?? 0;
    return el ? Math.round((full - el.clientWidth) / column()) : 0;
  }, [column]);

  const current = useCallback(
    () => goal.current ?? Math.round((scroller.current?.scrollLeft ?? 0) / column()),
    [column],
  );

  /** Keeps the state names and the progress bar in step with the table. */
  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    // A little slack: widths are rarely whole pixels.
    setAtStart(el.scrollLeft < 0.1 * column());
    setAtEnd(el.scrollLeft > (last() - 0.1) * column());
    if (heads.current)
      heads.current.style.transform = `translateX(${nudge.current - el.scrollLeft}px)`;
    // The bar is at its own right end exactly when the table is.
    const furthest = el.scrollWidth - el.clientWidth;
    if (seen.current && furthest > 0)
      seen.current.style.transform = `translateX(${(el.scrollLeft / furthest) * (el.clientWidth - seen.current.offsetWidth)}px)`;
  }, [column, last]);

  /** Puts the table at `left`; beyond either end, the states give a little. */
  const place = useCallback(
    (left: number, give: number) => {
      const el = scroller.current;
      if (!el) return;
      el.scrollLeft = left;
      nudge.current = give;
      table.current?.style.setProperty("--nudge", `${give}px`);
      update();
    },
    [table, update],
  );

  const stop = useCallback(() => {
    cancelAnimationFrame(frame.current);
    frame.current = 0;
  }, []);

  const settle = useCallback(() => {
    stop();
    goal.current = null;
    scroller.current?.style.removeProperty("scroll-snap-type");
  }, [stop]);

  /** Glides to a state, starting at `speed` (px per ms, onwards is positive). */
  const go = useCallback(
    (step: number, speed = 0) => {
      const el = scroller.current;
      if (!el) return;
      stop();
      goal.current = Math.max(0, Math.min(last(), step));
      const target = goal.current * column();
      // Snapping would fight the move; it comes back once it settles.
      el.style.scrollSnapType = "none";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        place(target, 0);
        settle();
        return;
      }
      // A spring with no bounce: the one curve that can start at any speed
      // and still ease to a stop. Within a pixel by the end of `slow`.
      const distance = el.scrollLeft - nudge.current - target;
      const pace = 8 / motion.duration.slow;
      const toward = Math.max(0, Math.min(pace, -speed / (distance || 1)));
      const extra = distance * (pace - toward);
      let began: number | undefined;
      const tick = (now: number) => {
        began ??= now;
        const time = now - began;
        if (time >= motion.duration.slow) {
          place(target, 0);
          settle();
          return;
        }
        const at = target + (distance + extra * time) * Math.exp(-pace * time);
        const inside = Math.max(0, Math.min(last() * column(), at));
        place(inside, inside - at);
        frame.current = requestAnimationFrame(tick);
      };
      frame.current = requestAnimationFrame(tick);
    },
    [column, last, place, settle, stop],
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
      stop();
    };
  }, [stop, update]);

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
      from: number;
      left: number;
      moved: number;
      swiping: boolean;
      /** The last moment's movement, for the speed on letting go. */
      trail: { x: number; time: number }[];
    } | null = null;

    const start = (event: TouchEvent) => {
      const touch = event.touches[0];
      drag =
        event.touches.length > 1 || last() === 0
          ? null
          : {
              x: touch.clientX,
              y: touch.clientY,
              from: current(),
              left: 0,
              moved: 0,
              swiping: false,
              trail: [],
            };
    };
    const move = (event: TouchEvent) => {
      if (!drag) return;
      const { clientX, clientY } = event.touches[0];
      if (!drag.swiping) {
        const across = clientX - drag.x;
        const down = clientY - drag.y;
        if (Math.max(Math.abs(across), Math.abs(down)) < spacing["1"]) return;
        if (Math.abs(across) < Math.abs(down) * 0.8) {
          drag = null;
          return;
        }
        // Take over from wherever it is now, so nothing jumps.
        stop();
        goal.current = drag.from;
        drag.swiping = true;
        drag.x = clientX - Math.sign(across);
        drag.left = el.scrollLeft;
        el.style.scrollSnapType = "none";
      }
      if (event.cancelable) event.preventDefault();
      drag.moved = clientX - drag.x;
      drag.trail = [
        ...drag.trail.filter(({ time }) => event.timeStamp - time < 80),
        { x: clientX, time: event.timeStamp },
      ];
      const home = drag.from * column();
      const wanted = Math.max(
        home - column(),
        Math.min(home + column(), drag.left - drag.moved),
      );
      const inside = Math.max(0, Math.min(last() * column(), wanted));
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      place(inside, calm ? 0 : stretch(inside - wanted));
    };
    const end = (event: TouchEvent) => {
      const done = drag;
      drag = null;
      if (!done?.swiping) return;
      const first = done.trail[0];
      const latest = done.trail[done.trail.length - 1];
      // Holding still before letting go means no speed.
      const speed =
        latest.time > first.time && event.timeStamp - latest.time < 80
          ? (latest.x - first.x) / (latest.time - first.time)
          : 0;
      const flick = Math.abs(speed) > flickSpeed;
      // A flick decides by itself, even back the way it came; without one,
      // it has to have gone far enough.
      const way =
        flick || Math.abs(done.moved) > column() * farEnough
          ? Math.sign(flick ? speed : done.moved)
          : 0;
      const back = way !== 0 && way !== Math.sign(done.moved);
      go(back ? done.from : done.from - way, -speed);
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
  }, [column, current, go, last, place, stop, table]);

  return {
    atStart,
    atEnd,
    heads,
    seen,
    next: () => go(current() + 1),
    back: () => go(current() - 1),
    toStart: () => {
      go(0);
      // Its button is about to go: keep the keyboard's place in the table.
      scroller.current?.focus({ preventScroll: true });
    },
    scrollerProps: {
      ref: scroller,
      onScroll: update,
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

/** The real height of the row's component, true for the screen you're on. */
function RealHeight() {
  const label = useRef<HTMLSpanElement>(null);
  const [height, setHeight] = useState<number>();

  useEffect(() => {
    const measure = () => {
      const row = label.current?.closest("tr");
      // A button with a tooltip marks the part to measure.
      const picture =
        row?.querySelector("[data-real-height]") ??
        row?.querySelector(".state-table-picture > *");
      // The computed height is the real one, before the picture's scale.
      if (picture)
        setHeight(Math.round(Number.parseFloat(getComputedStyle(picture).height)));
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

/**
 * A chevron in the row of state names (Ellie, 16 Dec 2026). With nowhere
 * to go it greys out but stays, so there's always a visible way along.
 */
function Step({
  to,
  label,
  disabled = false,
  onClick,
  children,
}: {
  to: "next" | "back" | "start";
  label: string;
  disabled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <div className="state-table-step" data-to={to}>
      <Tooltip
        align={to === "next" ? "end" : "start"}
        disabled={disabled}
        label={label}
      >
        <Button
          aria-disabled={disabled || undefined}
          aria-label={label}
          // Grey rather than the usual 16%: this thin, that would vanish.
          className="size-8 gap-0 text-muted-foreground aria-disabled:text-border aria-disabled:opacity-100 [&_svg]:size-icon-small"
          onClick={onClick}
          size="large"
          variant="quiet"
        >
          {children}
        </Button>
      </Tooltip>
    </div>
  );
}

/** The pointer for a state, going by its name. */
function Pointer({ state }: { state: string }) {
  if (state === "Item hover") return <StatePointer kind="hand" onItem />;
  return /(hover|pressed)$/i.test(state) ? <StatePointer kind="hand" /> : null;
}

const titleStyle = "type-x-small font-semibold uppercase text-muted-foreground";

/**
 * Types down, states across, as pictures: smaller than the real thing,
 * and they can't be hovered or reached (Ellie, 15 Dec 2026; she approved
 * it from a prototype). The layout is `.state-table` in app/globals.css.
 *
 * The types sit in a tinted column that stays at the left. With room for
 * every state it's an ordinary table. With less, as many states show as
 * fit, never fewer than two: the right edge fades and a bar along the
 * bottom shows how far along you are. Chevrons beside the state names
 * step along and back; at the far end a double one goes back to the start. Type
 * names wrap before the states get squeezed. The state names stay at the
 * top of the screen until the whole table has gone by.
 */
export function StateTable({
  label,
  states,
  rows,
  scale = 0.75,
  heights = true,
  pointers = true,
}: {
  /** What it shows, for screen readers, e.g. "Button states". */
  label: string;
  states: readonly string[];
  rows: StateTableRow[];
  /** The biggest the pictures get, next to the real thing. */
  scale?: number;
  /** Each type's real height; not for things that grow with their content. */
  heights?: boolean;
  /** A cursor on whatever is hovered or pressed; off if the cells have their own. */
  pointers?: boolean;
}) {
  const { table, fit } = useFit(states.length, scale);
  const { atStart, atEnd, heads, next, back, toStart, scrollerProps, seen } =
    useSteps(table);

  return (
    <div className="state-table-clip">
      <div
        className="state-table relative"
        data-all={(fit && fit.shown === states.length) || undefined}
        data-compact={(fit && fit.shown < states.length) || undefined}
        data-end={atEnd || undefined}
        ref={table}
        style={
          {
            "--count": states.length,
            "--shown": fit?.shown,
            "--scale": fit?.scale ?? scale,
          } as CSSProperties
        }
      >
        {/* The state names you see stay at the top of the screen, so they sit
          outside the part that moves sideways. Screen readers use the
          table's own headings, below. */}
        <div className="state-table-heads">
          <div aria-hidden="true">
            <div ref={heads}>
              {states.map((state) => (
                <span className={titleStyle} key={state}>
                  {state}
                </span>
              ))}
            </div>
          </div>
          {atEnd && !atStart ? (
            <Step label="Back to start" onClick={toStart} to="start">
              <ChevronUpIcon className="-rotate-90" />
              <ChevronUpIcon className="-ml-1 -rotate-90" />
            </Step>
          ) : null}
          <Step disabled={atStart} label="Previous state" onClick={back} to="back">
            <ChevronUpIcon className="-rotate-90" />
          </Step>
          <Step disabled={atEnd} label="Next state" onClick={next} to="next">
            <ChevronUpIcon className="rotate-90" />
          </Step>
        </div>
        <section
          aria-label={label}
          className="state-table-scroller"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: lets the keyboard move it along.
          tabIndex={0}
          {...scrollerProps}
        >
          <table>
            <thead className="sr-only">
              <tr>
                <td />
                {states.map((state) => (
                  <th key={state} scope="col">
                    {state}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(({ name, onBand, top, cells }) => (
                <tr data-band={onBand} data-top={top} key={name}>
                  <th scope="row">
                    <span className={titleStyle}>{name}</span>
                    {heights ? <RealHeight /> : null}
                  </th>
                  {cells.map((cell, index) => (
                    <td key={states[index]}>
                      {typeof cell === "string" ? (
                        <span className="type-x-small text-muted-foreground">
                          {cell}
                        </span>
                      ) : cell ? (
                        <div className="state-table-picture" inert>
                          {cell}
                          {pointers ? <Pointer state={states[index]} /> : null}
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
        <div aria-hidden="true" className="state-table-track">
          <span ref={seen} />
        </div>
      </div>
    </div>
  );
}
