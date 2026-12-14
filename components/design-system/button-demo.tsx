import { Menu } from "lucide-react";
import type { ReactNode } from "react";

import { Button, type ButtonProps } from "@/components/button/button";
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
    name: "Quiet, large",
    props: { variant: "quiet", size: "large", "aria-label": "Menu" },
    children: <Menu aria-hidden="true" />,
  },
];

/**
 * Every button in every state (rest, hover, keyboard focus, disabled),
 * frozen side by side in light and dark mode.
 */
export function ButtonDemo() {
  return (
    <div className="grid gap-6">
      {modes.map((mode) => (
        <div
          className={`${mode} overflow-x-auto rounded-large border border-border bg-background p-8 text-foreground`}
          key={mode}
        >
          <table className="w-full border-separate border-spacing-x-6 border-spacing-y-4">
            <caption className="sr-only">Buttons in {mode} mode</caption>
            <thead>
              <tr>
                <td />
                {states.map(({ name }) => (
                  <th
                    className="type-small text-left font-regular text-muted-foreground"
                    key={name}
                    scope="col"
                  >
                    {name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {examples.map((example) => (
                <tr key={example.name}>
                  <th
                    className="type-small whitespace-nowrap text-left font-regular text-muted-foreground"
                    scope="row"
                  >
                    {example.name}
                  </th>
                  {states.map((state) => (
                    <td key={state.name}>
                      <Button
                        className={example.className}
                        tabIndex={-1}
                        {...example.props}
                        {...state.props}
                      >
                        {example.children}
                      </Button>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
