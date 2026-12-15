"use client";

import { Menu } from "lucide-react";
import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
import { ExamplePanel } from "@/components/design-system/example-panel";
import { StateTable, type StateTableRow } from "@/components/design-system/state-table";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PlayIcon } from "@/components/icons/play-icon";
import { ModeSwitch } from "@/components/theme/mode-switch";
import { HoldTip } from "@/components/tip/hold-tip";

const states = [
  { name: "Rest", props: {} },
  { name: "Hover", props: { demo: "hover" } },
  { name: "Pressed", props: { demo: "pressed" } },
  { name: "Focus", props: { demo: "focus" } },
  { name: "Disabled", props: { disabled: true } },
] as const satisfies { name: string; props: Partial<ButtonProps> }[];

type Example = {
  name: string;
  props: Partial<ButtonProps>;
  children: ReactNode;
  /** What its tip says, when live (the tip rule: icon-only buttons). */
  tip?: string;
  /** Sits on the contact band, not the page. */
  onBand?: boolean;
};

/** One per button type, as used on the site. */
const examples: Example[] = [
  { name: "Primary", props: { variant: "primary" }, children: "View CV" },
  { name: "Secondary", props: { variant: "secondary" }, children: "View CV" },
  {
    name: "Icon",
    props: { variant: "action", size: "small", "aria-label": "Play" },
    children: <PlayIcon />,
    tip: "Play",
  },
  {
    name: "Floating icon",
    props: {
      variant: "action",
      size: "large",
      floating: true,
      "aria-label": "Jump to top",
    },
    children: <ChevronUpIcon />,
    tip: "Jump to top",
  },
  {
    name: "Contact",
    props: { variant: "outline", size: "large", "aria-label": "LinkedIn" },
    children: <LinkedInIcon />,
    onBand: true,
  },
  {
    name: "Quiet, icon after",
    props: { variant: "quiet", size: "small" },
    children: (
      <>
        View case study
        <ChevronUpIcon className="rotate-90" />
      </>
    ),
  },
  {
    name: "Quiet, icon first",
    props: { variant: "quiet", size: "small" },
    children: (
      <>
        <ChevronUpIcon className="-rotate-90" />
        Back to portfolio
      </>
    ),
  },
  {
    name: "Quiet menu",
    props: { variant: "quiet", size: "large", "aria-label": "Menu" },
    children: <Menu aria-hidden="true" />,
    tip: "Open menu",
  },
];

const rows: StateTableRow[] = [
  ...examples.map(({ name, props, children, onBand }) => ({
    name,
    onBand,
    cells: states.map((state) => (
      <Button key={state.name} {...props} {...state.props}>
        {children}
      </Button>
    )),
  })),
  {
    name: "Light/dark switch",
    cells: states.map((state) =>
      "disabled" in state.props ? null : (
        <ModeSwitch frozen key={state.name} {...state.props} />
      ),
    ),
  },
];

/**
 * Every button in every state at a glance (Ellie, 15 Dec 2026): types
 * down, states across. The buttons in the table are pictures; the live
 * ones underneath are real size. On smaller screens it moves along one
 * state at a time (see `StateTable`).
 */
export function ButtonDemo() {
  return (
    <ExamplePanel label="Buttons" wide>
      <StateTable
        label="Button states"
        rows={rows}
        states={states.map(({ name }) => name)}
      />
      {/* Live and real size: hover, click and tab to try them. */}
      <ul
        aria-label="Live buttons"
        className="flex flex-wrap items-center gap-6 border-border border-t px-6 py-8 tablet:px-8"
      >
        {examples
          .filter(({ onBand }) => !onBand)
          .map(({ name, props, children, tip }) => (
            <li key={name}>
              {tip ? (
                <HoldTip align="start" label={tip}>
                  <Button {...props}>{children}</Button>
                </HoldTip>
              ) : (
                <Button {...props}>{children}</Button>
              )}
            </li>
          ))}
      </ul>
    </ExamplePanel>
  );
}
