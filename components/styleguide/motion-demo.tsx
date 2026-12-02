"use client";

import { Play } from "lucide-react";
import { useState } from "react";

import { Reveal, type RevealPattern } from "@/components/motion/reveal";

const patterns: Array<{ pattern: RevealPattern; description: string }> = [
  { pattern: "fade-in", description: "Fades in." },
  {
    pattern: "flip-up",
    description: "Flips upright around its middle, with a gentle spring.",
  },
  { pattern: "slide-down", description: "Drops in from above." },
  { pattern: "slide-in", description: "Slides in from the side." },
];

const menuItems = [
  "House of Travel",
  "Southern Cross",
  "Be Intent",
  "Other Design Work",
];

/** A mock WORK menu showing the dropdown pattern. Not the real nav (M3). */
function DropdownDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid gap-3">
      <p className="type-body font-semibold">
        dropdown: the drawer slides down from behind the nav, and only fades in once
        it&apos;s past the text
      </p>
      <div className="rounded-large bg-surface-subtle p-6">
        <div className="grid justify-items-start">
          <button
            aria-expanded={open}
            className="type-body relative z-10 rounded-round bg-surface-subtle px-4 py-2 font-semibold uppercase tracking-wide text-foreground"
            onClick={() => setOpen((current) => !current)}
            type="button"
          >
            Work {open ? "▴" : "▾"}
          </button>
          <ul
            className="mt-2 grid gap-1 rounded-medium bg-surface-raised p-3 shadow-high"
            data-dropdown=""
            data-open={open ? "" : undefined}
          >
            {menuItems.map((item) => (
              <li className="type-body rounded-small px-3 py-2" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

/**
 * Play button that replays a demo. Temporary: built for /styleguide only.
 * TODO(M3): fold into the button component as the icon-only "action"
 * variant (no border, hugs the icon, `action` colour), then use that here.
 */
function ReplayButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button
      aria-label={`Replay ${label}`}
      className="inline-flex shrink-0 items-center justify-center rounded-round bg-action px-6 py-2 text-action-foreground shadow-low transition-shadow duration-fast hover:shadow-medium"
      onClick={onClick}
      type="button"
    >
      <Play
        aria-hidden="true"
        className="h-5 w-5"
        fill="currentColor"
        strokeLinejoin="round"
      />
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
              <ReplayButton label={pattern} onClick={() => replay(pattern)} />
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
          <ReplayButton label="stagger" onClick={() => replay("stagger")} />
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
      <DropdownDemo />
    </div>
  );
}
