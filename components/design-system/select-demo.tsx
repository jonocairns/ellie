"use client";

import { Shapes } from "lucide-react";
import { type ReactNode, useState } from "react";

import { ExamplePanel } from "@/components/design-system/example-panel";
import { StateTable } from "@/components/design-system/state-table";
import { Select, type SelectDemoState } from "@/components/select/select";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Focus", demo: "focus" },
  { name: "Selected", demo: "open" },
  { name: "Item hover", demo: "option-hover" },
  { name: "Item focus", demo: "option-focus" },
  { name: "Opens up", demo: "open-up" },
] as const satisfies { name: string; demo: SelectDemoState | undefined }[];

const options = ["Option 1", "Option 2", "Option 3"] as const;
type Option = (typeof options)[number];

const withIcon = (option: Option) => (
  <span className="flex items-center gap-2 whitespace-nowrap">
    <Shapes aria-hidden="true" className="size-icon-small" />
    {option}
  </span>
);
const optionContent: Record<Option, ReactNode> = {
  "Option 1": withIcon("Option 1"),
  "Option 2": withIcon("Option 2"),
  "Option 3": withIcon("Option 3"),
};

/**
 * The form dropdown, with words and with icons: every state in the states
 * table, then live ones, real size: click one to open its list.
 */
export function SelectDemo() {
  const [plain, setPlain] = useState<Option>("Option 1");
  const [iconed, setIconed] = useState<Option>("Option 1");
  // The lists open inside the panel, so they take the panel's mode.
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);
  const words = { label: "Label", onChange: setPlain, options };
  const icons = { ...words, onChange: setIconed, optionContent };
  return (
    <ExamplePanel label="Dropdown" wide>
      <StateTable
        label="Dropdown states"
        rows={[
          {
            name: "Words",
            top: true,
            cells: states.map(({ name, demo }) => (
              <Select key={name} {...words} demo={demo} value="Option 1" />
            )),
          },
          {
            name: "Icons and words",
            top: true,
            cells: states.map(({ name, demo }) => (
              <Select key={name} {...icons} demo={demo} value="Option 1" />
            )),
          },
        ]}
        states={states.map(({ name }) => name)}
      />
      <div
        className="relative flex flex-wrap gap-x-10 gap-y-6 border-border border-t px-6 py-8 tablet:px-8"
        ref={setPanel}
      >
        <Select {...words} container={panel} value={plain} />
        <Select {...icons} container={panel} value={iconed} />
      </div>
    </ExamplePanel>
  );
}
