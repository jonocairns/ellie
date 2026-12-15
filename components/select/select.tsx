"use client";

import * as RadixSelect from "@radix-ui/react-select";
import { Check, ChevronDown } from "lucide-react";

import { useId, useRef, useState } from "react";

import { cn } from "@/lib/utils";

/** Look-only states frozen for /design-system. */
export type SelectDemoState = "hover" | "focus";

/**
 * Form dropdown (Ellie's Figma, 15 Dec 2026): a visible label, then a
 * small outlined box with the chosen option and a chevron. Clicking
 * opens a list of options underneath. Built on Radix Select, so it
 * works with a keyboard (arrows, Enter, Escape, typing a letter) and a
 * screen reader without custom code. For forms and pickers, not the
 * nav: the nav's WORK menu is its own component.
 *
 * Focus ring for the keyboard only (Ellie, 15 Dec 2026): after choosing
 * with a mouse or finger, Radix puts focus back on the box, which some
 * browsers treat as keyboard focus. So a pointer choice hides the ring
 * until the next key press.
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
  const [byPointer, setByPointer] = useState(false);
  const open = useRef(false);
  return (
    <div className="flex items-center gap-3 justify-self-start">
      <span className="type-body font-medium text-foreground" id={id}>
        {label}
      </span>
      <RadixSelect.Root
        onOpenChange={(next) => {
          open.current = next;
        }}
        onValueChange={(next) => onChange(next as Value)}
        value={value}
      >
        <RadixSelect.Trigger
          aria-labelledby={id}
          className={cn(
            "type-body state-layer state-layer-quiet inline-flex items-center gap-3 rounded-small border border-input px-3 py-1 font-semibold text-accent-strong",
            byPointer && "focus-visible:ring-0 focus-visible:ring-offset-0",
          )}
          data-demo={demo}
          // Leaving the box (not into its own list) or a key press: back
          // to normal, so the ring shows when the keyboard returns.
          onBlur={() => {
            if (!open.current) setByPointer(false);
          }}
          onKeyDown={() => setByPointer(false)}
          onPointerDown={() => setByPointer(true)}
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
                  className="type-body relative flex cursor-pointer select-none items-center gap-3 rounded-small py-1 pr-3 pl-9 outline-none focus-visible:ring-0 data-[highlighted]:bg-muted data-[state=checked]:font-semibold"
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
