"use client";

import { useState } from "react";

import { ExamplePanel } from "@/components/design-system/example-panel";
import {
  type Layout,
  layoutOptions,
  layouts,
} from "@/components/design-system/layout-preview";
import { StateTable } from "@/components/design-system/state-table";
import { Select, type SelectDemoState } from "@/components/select/select";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Focus", demo: "focus" },
] as const satisfies { name: string; demo: SelectDemoState | undefined }[];

const sizes = ["Phone", "Tablet", "Desktop"] as const;

/**
 * The form dropdown, with words and with icons: every state in the states
 * table, then live ones, real size: click one to open its list.
 */
export function SelectDemo() {
  const [size, setSize] = useState<(typeof sizes)[number]>("Phone");
  const [layout, setLayout] = useState<Layout>("phone");
  // The lists open inside the panel, so they take the panel's mode.
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const words = {
    label: "Screen size",
    onChange: setSize,
    options: sizes,
  };
  const icons = {
    label: "Layout width",
    onChange: setLayout,
    optionContent: layoutOptions,
    options: layouts,
  };
  return (
    <ExamplePanel label="Dropdown" wide>
      <StateTable
        label="Dropdown states"
        rows={[
          {
            name: "Words",
            cells: states.map(({ name, demo }) => (
              <Select key={name} {...words} demo={demo} value="Phone" />
            )),
          },
          {
            name: "Icons and words",
            cells: states.map(({ name, demo }) => (
              <Select key={name} {...icons} demo={demo} value="phone" />
            )),
          },
        ]}
        states={states.map(({ name }) => name)}
      />
      <div
        className="relative flex flex-wrap gap-x-10 gap-y-6 border-border border-t px-6 py-8 tablet:px-8"
        ref={setPanel}
      >
        <Select {...words} container={panel} value={size} />
        <Select {...icons} container={panel} value={layout} />
      </div>
    </ExamplePanel>
  );
}
