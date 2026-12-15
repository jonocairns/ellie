"use client";

import { Menu } from "lucide-react";
import { type ReactNode, useState } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
import { StatePicker } from "@/components/design-system/state-picker";
import { ChevronUpIcon } from "@/components/icons/chevron-up-icon";
import { LinkedInIcon } from "@/components/icons/linkedin-icon";
import { PlayIcon } from "@/components/icons/play-icon";

const modes = ["light", "dark"] as const;

const states = [
  { name: "Rest", props: {} },
  { name: "Hover", props: { demo: "hover" } },
  { name: "Pressed", props: { demo: "pressed" } },
  { name: "Focus", props: { demo: "focus" } },
  { name: "Disabled", props: { disabled: true } },
] as const satisfies { name: string; props: Partial<ButtonProps> }[];

/** One row per variant and size, as used on the site. */
const examples: {
  name: string;
  props: Partial<ButtonProps>;
  children: ReactNode;
  className?: string;
}[] = [
  { name: "Primary", props: { variant: "primary" }, children: "View CV" },
  {
    name: "Action, small",
    props: { variant: "action", size: "small", "aria-label": "Play" },
    children: <PlayIcon />,
  },
  {
    name: "Action, large: floating",
    props: {
      variant: "action",
      size: "large",
      floating: true,
      "aria-label": "Back to top",
    },
    children: <ChevronUpIcon />,
  },
  {
    name: "Action, large: contact",
    props: { variant: "action", size: "large", "aria-label": "LinkedIn" },
    children: <LinkedInIcon />,
  },
  {
    name: "Quiet, small",
    props: { variant: "quiet", size: "small" },
    className: "type-eyebrow text-eyebrow",
    children: (
      <>
        View case study
        <ChevronUpIcon className="size-icon-small rotate-90" />
      </>
    ),
  },
  {
    // The icon can go either side: before the words for going back.
    name: "Quiet, small: icon first",
    props: { variant: "quiet", size: "small" },
    className: "type-x-small font-semibold uppercase text-foreground",
    children: (
      <>
        <ChevronUpIcon className="size-icon-small -rotate-90 text-accent" />
        Back to portfolio
      </>
    ),
  },
  {
    name: "Quiet, large",
    props: { variant: "quiet", size: "large", "aria-label": "Menu" },
    children: <Menu aria-hidden="true" />,
  },
];

/**
 * Every button, one example each, in light and dark mode side by side
 * (Ellie's option A, 14 Dec 2026). A state dropdown above switches them
 * all between rest (live: hover, click and tab to try), hover, pressed,
 * focus and disabled, instead of a wide table of every state.
 */
export function ButtonDemo() {
  const [state, setState] = useState<(typeof states)[number]["name"]>("Rest");
  const stateProps = states.find(({ name }) => name === state)?.props ?? {};

  return (
    <div className="grid gap-6">
      <StatePicker
        label="Button state"
        onChange={setState}
        states={states.map(({ name }) => name)}
        value={state}
      />
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <ul
            aria-label={`Buttons in ${mode} mode`}
            className={`${mode} grid content-start gap-6 rounded-large border border-border bg-background p-8 text-foreground tablet:grid-cols-2`}
            key={mode}
          >
            {examples.map((example) => (
              <li
                className="grid content-start justify-items-start gap-3"
                key={example.name}
              >
                <span className="type-small text-muted-foreground">{example.name}</span>
                <Button
                  className={example.className}
                  tabIndex={state === "Rest" ? undefined : -1}
                  {...example.props}
                  {...stateProps}
                >
                  {example.children}
                </Button>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
