"use client";

import { type ReactNode, useState } from "react";

import { Button } from "@/components/button/button";
import { PlayIcon } from "@/components/icons/play-icon";
import { Reveal, type RevealPattern } from "@/components/motion/reveal";
import { Tooltip } from "@/components/tooltip/tooltip";

const patterns: RevealPattern[] = ["fade-in", "flip-up", "slide-down", "slide-in"];
const staggerCards = ["stagger", "", "", ""];

/**
 * Play button that replays a demo (a small action button). Hidden while
 * its animation plays; fades in (fade-in pattern) each time it ends
 * (Ellie, 14 Dec 2026). While hidden it can't be clicked or reached with
 * the keyboard.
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
    <div data-reveal="fade-in" data-visible={playing ? undefined : ""} inert={playing}>
      <Tooltip align="start" label="Replay">
        <Button aria-label={`Replay ${label}`} onClick={onClick} variant="action">
          <PlayIcon />
        </Button>
      </Tooltip>
    </div>
  );
}

/** A tile that names itself and holds its own controls. */
function Tile({ label, children }: { label: string; children?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-medium border border-border bg-surface p-6 shadow-medium">
      {/* Empty tiles keep the same height as named ones. */}
      <p aria-hidden={label ? undefined : true} className="type-heading-3">
        {label || " "}
      </p>
      {children}
    </div>
  );
}

/** Replayable demos of every entrance pattern, and the stagger. */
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
          // Clips sideways only (slide-in comes from outside the tile),
          // with room so the tile's shadow isn't cut off. Clipping up and
          // down too hid slide-down completely, so it never started.
          <div className="-mx-4 overflow-x-clip px-4" key={pattern}>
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
    </div>
  );
}
