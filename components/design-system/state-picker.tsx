"use client";

import { ChevronDown } from "lucide-react";

/**
 * Picks which state a component demo shows (Ellie, 15 Dec 2026: a
 * dropdown, cleaner than a row of tabs). The browser's own dropdown, so
 * it works with a keyboard, a screen reader and a phone's native picker
 * without custom code. Same look as the nav tabs' text. "Rest" is live:
 * hover, click and Tab to try the real thing.
 */
export function StatePicker<Name extends string>({
  label,
  states,
  value,
  onChange,
}: {
  /** What's being picked, for screen readers, e.g. "Button state". */
  label: string;
  states: readonly Name[];
  value: Name;
  onChange: (state: Name) => void;
}) {
  return (
    <div className="relative inline-flex items-center justify-self-start text-foreground">
      <select
        aria-label={label}
        className="type-body-large cursor-pointer appearance-none rounded-small bg-transparent py-2 pr-8 pl-1 font-semibold uppercase"
        onChange={(event) => onChange(event.target.value as Name)}
        value={value}
      >
        {states.map((state) => (
          <option key={state} value={state}>
            {state}
          </option>
        ))}
      </select>
      <ChevronDown
        aria-hidden="true"
        className="pointer-events-none absolute right-1 size-icon-medium"
      />
    </div>
  );
}
