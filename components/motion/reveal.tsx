"use client";

import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from "react";

export type RevealPattern = "fade-in" | "flip-up" | "slide-down" | "slide-in";

type RevealProps = {
  pattern: RevealPattern;
  children: ReactNode;
  /** Position in a group: each step waits one `motion.stagger` longer. */
  index?: number;
  /** slide-in only: come in from the end (right) or the start (left). */
  from?: "start" | "end";
  className?: string;
  /** Change this value to play the animation again (used by /styleguide). */
  replayKey?: number;
};

/**
 * Plays one of the named entrance patterns when the element scrolls into
 * view. Timings, curves and distances all come from the motion tokens; the
 * CSS lives in app/globals.css. Reduced motion turns every pattern into a
 * quick fade.
 */
export function Reveal({
  pattern,
  children,
  index = 0,
  from = "end",
  className,
  replayKey = 0,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  // biome-ignore lint/correctness/useExhaustiveDependencies: replayKey restarts the animation on purpose.
  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    setVisible(false);
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          // Wait a frame so a replay starts from the hidden state.
          requestAnimationFrame(() => setVisible(true));
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [replayKey]);

  return (
    <div
      className={className}
      data-reveal={pattern}
      data-reveal-from={pattern === "slide-in" ? from : undefined}
      data-visible={visible ? "" : undefined}
      ref={ref}
      style={{ "--reveal-index": index } as CSSProperties}
    >
      {children}
    </div>
  );
}
