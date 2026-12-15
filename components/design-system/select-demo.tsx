"use client";

import { useState } from "react";

import { ExamplePanel } from "@/components/design-system/example-panel";
import { StateTable } from "@/components/design-system/state-table";
import { Select, type SelectDemoState } from "@/components/select/select";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Focus", demo: "focus" },
] as const satisfies { name: string; demo: SelectDemoState | undefined }[];

const sizes = ["Phone", "Tablet", "Desktop"] as const;

/**
 * The form dropdown: every state in the states table, then a live one,
 * real size: click it to open the list.
 */
export function SelectDemo() {
  const [size, setSize] = useState<(typeof sizes)[number]>("Phone");
  // The list opens inside the panel, so it takes the panel's mode.
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const props = {
    label: "Screen size",
    onChange: setSize,
    options: sizes,
    value: size,
  };
  return (
    <ExamplePanel label="Dropdown" wide>
      <StateTable
        label="Dropdown states"
        rows={[
          {
            name: "Dropdown",
            cells: states.map(({ name, demo }) => (
              <Select key={name} {...props} demo={demo} value="Phone" />
            )),
          },
        ]}
        states={states.map(({ name }) => name)}
      />
      <div
        className="relative grid border-border border-t px-6 py-8 tablet:px-8"
        ref={setPanel}
      >
        <Select {...props} container={panel} />
      </div>
    </ExamplePanel>
  );
}
