import { ModePair } from "@/components/design-system/mode-pair";
import { ModeSwitch } from "@/components/theme/mode-switch";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const;

/**
 * The light/dark switch on /design-system: its states frozen side by side
 * in light and dark mode, right-aligned like the real one (the knob shows the mode you're in; hover and
 * keyboard focus show the label). The real one is at the top right of
 * every page.
 */
export function ModeSwitchDemo() {
  return (
    <ModePair>
      {(mode) => (
        <ul
          className={`${mode} flex flex-wrap items-start justify-end gap-x-24 gap-y-16 rounded-large border border-border bg-background px-8 pt-8 pb-16 text-foreground`}
        >
          {states.map(({ name, demo }) => (
            <li className="grid justify-items-center gap-3" key={name}>
              {/* Name above: the label (like the real one) opens below. */}
              <span className="type-small text-muted-foreground">{name}</span>
              <ModeSwitch demo={demo} demoTheme={mode} />
            </li>
          ))}
        </ul>
      )}
    </ModePair>
  );
}
