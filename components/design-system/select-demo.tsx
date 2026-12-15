"use client";

import { useState } from "react";

import { ModePair } from "@/components/design-system/mode-pair";
import { Select, type SelectDemoState } from "@/components/select/select";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Focus", demo: "focus" },
] as const satisfies { name: string; demo: SelectDemoState | undefined }[];

const sizes = ["Phone", "Tablet", "Desktop"] as const;

/** A dropdown in each mode. Rest is live: click it to open the list. */
function Example({ mode, demo }: { mode: string; demo?: SelectDemoState }) {
  const [size, setSize] = useState<(typeof sizes)[number]>("Phone");
  // The list opens inside the panel, so it takes the panel's mode.
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  return (
    <div
      className={`${mode} grid rounded-large border border-border bg-background p-8 text-foreground`}
      ref={setPanel}
    >
      <Select
        container={panel}
        demo={demo}
        label="Screen size"
        onChange={setSize}
        options={sizes}
        value={size}
      />
    </div>
  );
}

/**
 * The form dropdown, light and dark side by side, with the state
 * dropdown above (Ellie's Figma, 15 Dec 2026).
 */
export function SelectDemo() {
  const [state, setState] = useState<(typeof states)[number]["name"]>("Rest");
  const demo = states.find(({ name }) => name === state)?.demo;
  return (
    <div className="grid gap-6">
      <Select
        label="Select state"
        onChange={setState}
        options={states.map(({ name }) => name)}
        value={state}
      />
      <ModePair>{(mode) => <Example demo={demo} mode={mode} />}</ModePair>
    </div>
  );
}
