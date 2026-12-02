"use client";

import { useState } from "react";

import { Reveal, type RevealPattern } from "@/components/motion/reveal";

const patterns: Array<{ pattern: RevealPattern; description: string }> = [
  { pattern: "fade-in", description: "Fades in. Base duration, ease-out." },
  { pattern: "flip-up", description: "Tilts back, then flips up into place. Spring." },
  {
    pattern: "slide-down",
    description: "Drops in from above. Base duration, ease-out.",
  },
  {
    pattern: "slide-in",
    description: "Slides in from the side. Slow duration, ease-out.",
  },
];

function ReplayButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      className="type-small rounded-round border border-border bg-surface px-4 py-2 font-semibold text-foreground hover:bg-secondary hover:text-secondary-foreground"
      onClick={onClick}
      type="button"
    >
      Replay
    </button>
  );
}

function DemoCard({ label, detail }: { label: string; detail?: string }) {
  return (
    <div className="rounded-medium border border-border bg-surface p-6 shadow-low">
      <p className="type-heading-3">{label}</p>
      {detail ? (
        <p className="type-small mt-2 text-muted-foreground">{detail}</p>
      ) : null}
    </div>
  );
}

/** Replayable demos of every entrance pattern and the stagger. */
export function MotionDemo() {
  const [replays, setReplays] = useState<Record<string, number>>({});
  const replay = (key: string) =>
    setReplays((current) => ({ ...current, [key]: (current[key] ?? 0) + 1 }));

  return (
    <div className="grid gap-10">
      <div className="grid gap-6 tablet:grid-cols-2">
        {patterns.map(({ pattern, description }) => (
          <div className="grid gap-3 overflow-hidden" key={pattern}>
            <div className="flex items-center justify-between gap-4">
              <p className="type-body font-semibold">{pattern}</p>
              <ReplayButton onClick={() => replay(pattern)} />
            </div>
            <Reveal key={replays[pattern] ?? 0} pattern={pattern}>
              <DemoCard detail={description} label={pattern} />
            </Reveal>
          </div>
        ))}
      </div>

      <div className="grid gap-3">
        <div className="flex items-center justify-between gap-4">
          <p className="type-body font-semibold">
            Stagger: flip-up cards appearing in sequence
          </p>
          <ReplayButton onClick={() => replay("stagger")} />
        </div>
        <div className="grid gap-4 tablet:grid-cols-4">
          {["01", "02", "03", "04"].map((label, index) => (
            <Reveal
              index={index}
              key={`${label}-${replays.stagger ?? 0}`}
              pattern="flip-up"
            >
              <DemoCard label={label} />
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}
