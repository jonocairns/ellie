"use client";

import { type ReactNode, useState } from "react";

import { PlayIcon } from "@/components/icons/play-icon";
import { Reveal, type RevealPattern } from "@/components/motion/reveal";

const patterns: RevealPattern[] = ["fade-in", "flip-up", "slide-down", "slide-in"];
const staggerCards = ["stagger", "", "", ""];
const menuItems = [
  "House of Travel",
  "Southern Cross",
  "Be Intent",
  "Other Design Work",
];

/**
 * Play button that replays a demo. Switched off (and faded to the disabled
 * opacity) while its animation plays; fades back in when it ends.
 * Temporary: built for /design-system only.
 * TODO(M3): fold into the button component as the icon-only "action"
 * variant (no border, hugs the icon, `action` colour), then use that here.
 */
function ReplayButton({
  label,
  playing,
  onClick,
}: {
  label: string;
  playing: boolean;
  onClick: () => void;
}) {
  return (
    <button
      aria-label={`Replay ${label}`}
      className="state-layer inline-flex shrink-0 items-center justify-center rounded-round bg-action px-4 py-2 text-action-foreground shadow-none transition duration-fast enabled:hover:shadow-button-hover disabled:opacity-disabled"
      disabled={playing}
      onClick={onClick}
      type="button"
    >
      <PlayIcon className="size-icon-small" />
    </button>
  );
}

/** A tile that names itself and holds its own controls. */
function Tile({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-medium border border-border bg-surface p-6 shadow-low">
      {/* Empty tiles keep the same height as named ones. */}
      <p aria-hidden={label ? undefined : true} className="type-heading-3">
        {label || " "}
      </p>
      {children}
    </div>
  );
}

/** Mock WORK menu showing the dropdown pattern. The real nav comes in M3. */
function DropdownDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="grid justify-items-start gap-4 rounded-medium border border-border bg-surface p-6 shadow-low">
      <p className="type-heading-3">dropdown</p>
      <div className="grid justify-items-start">
        <button
          aria-expanded={open}
          className="type-body relative z-10 rounded-round bg-surface px-4 py-2 font-semibold uppercase tracking-wide text-foreground"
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
  );
}

/** Replayable demos of every entrance pattern, the stagger and the dropdown. */
export function MotionDemo() {
  const [replays, setReplays] = useState<Record<string, number>>({});
  // Everything starts "playing": it animates in when scrolled into view.
  const [finished, setFinished] = useState<Record<string, boolean>>({});

  const replay = (key: string) => {
    setFinished((current) => ({ ...current, [key]: false }));
    setReplays((current) => ({ ...current, [key]: (current[key] ?? 0) + 1 }));
  };
  const finish = (key: string) =>
    setFinished((current) => ({ ...current, [key]: true }));

  return (
    <div className="grid gap-6">
      <div className="grid gap-6 tablet:grid-cols-2">
        {patterns.map((pattern) => (
          <div className="overflow-hidden" key={pattern}>
            <Reveal
              key={replays[pattern] ?? 0}
              onFinish={() => finish(pattern)}
              pattern={pattern}
            >
              <Tile label={pattern}>
                <ReplayButton
                  label={pattern}
                  onClick={() => replay(pattern)}
                  playing={!finished[pattern]}
                />
              </Tile>
            </Reveal>
          </div>
        ))}
      </div>

      <div className="grid gap-4 tablet:grid-cols-4">
        {staggerCards.map((label, index) => {
          const last = index === staggerCards.length - 1;
          return (
            <Reveal
              index={index}
              // biome-ignore lint/suspicious/noArrayIndexKey: cards are fixed and never reorder.
              key={`${index}-${replays.stagger ?? 0}`}
              onFinish={last ? () => finish("stagger") : undefined}
              pattern="flip-up"
            >
              <Tile label={label}>
                {last ? (
                  <ReplayButton
                    label="stagger"
                    onClick={() => replay("stagger")}
                    playing={!finished.stagger}
                  />
                ) : null}
              </Tile>
            </Reveal>
          );
        })}
      </div>

      <DropdownDemo />
    </div>
  );
}
