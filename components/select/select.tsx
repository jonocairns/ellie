"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";
import { useId } from "react";

/** Look-only states frozen for /design-system. */
export type SelectDemoState = "hover" | "focus";

/**
 * Form dropdown (Ellie's Figma, 15 Dec 2026): a visible label, then a
 * small outlined box with the chosen option and a chevron. Clicking
 * opens a list of options underneath. Built on Radix Select, so it
 * works with a keyboard (arrows, Enter, Escape, typing a letter) and a
 * screen reader without custom code. For forms and pickers, not the
 * nav: the nav's WORK menu is its own component.
 */
export function Select<Value extends string>({
  label,
  options,
  value,
  onChange,
  demo,
  container,
}: {
  /** Shown before the box, e.g. "Select state". */
  label: string;
  options: readonly Value[];
  value: Value;
  onChange: (value: Value) => void;
  /** Freezes a look for /design-system. */
  demo?: SelectDemoState;
  /** Where the list opens in the page (for a demo in a fixed mode, so
   *  the list takes that mode's colours). Default: the end of the page. */
  container?: HTMLElement | null;
}) {
  const id = useId();
  return (
    <div className="flex items-center gap-3 justify-self-start">
      <span className="type-small font-medium text-foreground" id={id}>
        {label}
      </span>
      <RadixSelect.Root onValueChange={(next) => onChange(next as Value)} value={value}>
        <RadixSelect.Trigger
          aria-labelledby={id}
          className="type-small state-layer state-layer-quiet inline-flex items-center gap-3 rounded-small border border-input px-2 py-1 font-semibold text-accent-strong"
          data-demo={demo}
          tabIndex={demo ? -1 : undefined}
        >
          <RadixSelect.Value />
          <RadixSelect.Icon>
            <ChevronDown
              aria-hidden="true"
              className="size-icon-small text-foreground"
            />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal container={container}>
          <RadixSelect.Content
            className="select-content z-50 rounded-small border border-border bg-popover p-1 text-popover-foreground shadow-medium"
            position="popper"
            sideOffset={4}
          >
            <RadixSelect.Viewport>
              {options.map((option) => (
                <RadixSelect.Item
                  className="type-small relative flex cursor-pointer select-none items-center gap-3 rounded-small py-1 pr-2 pl-8 outline-none focus-visible:ring-0 data-[highlighted]:bg-muted data-[state=checked]:font-semibold"
                  key={option}
                  value={option}
                >
                  <RadixSelect.ItemIndicator className="absolute left-2 inline-flex">
                    <Check aria-hidden="true" className="size-icon-small" />
                  </RadixSelect.ItemIndicator>
                  <RadixSelect.ItemText>{option}</RadixSelect.ItemText>
                </RadixSelect.Item>
              ))}
            </RadixSelect.Viewport>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root>
    </div>
  );
}
