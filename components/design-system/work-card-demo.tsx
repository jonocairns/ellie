"use client";

import { useState } from "react";

import { WorkCard, type WorkCardProps } from "@/components/card/work-card";
import { StatePicker } from "@/components/design-system/state-picker";

const modes = ["light", "dark"] as const;
const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const satisfies { name: string; demo: WorkCardProps["demo"] }[];

/** Sample content: the House of Travel case study card. */
const sample: Omit<WorkCardProps, "demo"> = {
  href: "/my-work",
  number: "01",
  company: "House of Travel Holdings",
  role: "Sole UX & product designer",
  years: "2025–2026",
  image: {
    src: "/assets/house-of-travel/design-system-preview.png",
    alt: "Pages from the House of Travel design system",
  },
  summary:
    "Establishing UX practice from scratch, building three design systems, and shipping the Tripbuilder checkout flow for travel consultants.",
};

/**
 * The work card, light and dark side by side, with the state dropdown
 * (Ellie, 15 Dec 2026). Rest is live. The glass shows only over
 * something colourful; on the plain page it reads as the page colour.
 */
export function WorkCardDemo() {
  const [state, setState] = useState<(typeof states)[number]["name"]>("Rest");
  const demo = states.find(({ name }) => name === state)?.demo;

  return (
    <div className="grid gap-6">
      <StatePicker
        label="Work card state"
        onChange={setState}
        states={states.map(({ name }) => name)}
        value={state}
      />
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <div
            className={`${mode} rounded-large border border-border bg-background p-8 text-foreground`}
            key={mode}
          >
            <WorkCard {...sample} demo={demo} />
          </div>
        ))}
      </div>
    </div>
  );
}
