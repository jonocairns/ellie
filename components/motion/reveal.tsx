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
  /** Called once the entrance animation has finished. */
  onFinish?: () => void;
};

/**
 * Plays one of the named entrance patterns when the element scrolls into
 * view. Timings, curves and distances all come from the motion tokens; the
 * CSS lives in app/globals.css. Reduced motion turns every pattern into a
 * quick fade. To play it again, re-mount it with a new React `key`.
 */
export function Reveal({
  pattern,
  children,
  index = 0,
  from = "end",
  className,
  onFinish,
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      className={className}
      data-reveal={pattern}
      data-reveal-from={pattern === "slide-in" ? from : undefined}
      data-visible={visible ? "" : undefined}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget && event.propertyName === "opacity") {
          onFinish?.();
        }
      }}
      ref={ref}
      style={{ "--reveal-index": index } as CSSProperties}
    >
      {children}
    </div>
  );
}
