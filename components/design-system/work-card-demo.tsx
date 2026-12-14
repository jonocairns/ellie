import { WorkCard, type WorkCardProps } from "@/components/card/work-card";

const modes = ["light", "dark"] as const;
const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const;

/** Sample content: the House of Travel case study card. */
const sample: Omit<WorkCardProps, "demo"> = {
  href: "/my-work",
  number: "01",
  company: "House of Travel Holdings",
  role: "Sole UX & product designer",
  years: "2025–2026",
  image: {
    src: "/assets/house-of-travel/design-system-preview.png",
    alt: "Pages from the House of Travel design system",
  },
  summary:
    "Establishing UX practice from scratch, building three design systems, and shipping the Tripbuilder checkout flow for travel consultants.",
};

/**
 * The work card in each state, light and dark. The glass shows only over
 * something colourful; on the plain page it reads as the page colour.
 */
export function WorkCardDemo() {
  return (
    <div className="grid gap-6">
      {modes.map((mode) => (
        <ul
          className={`${mode} grid gap-8 rounded-large border border-border bg-background p-8 text-foreground tablet:grid-cols-2`}
          key={mode}
        >
          {states.map(({ name, demo }) => (
            <li className="grid content-start gap-3" key={name}>
              <span className="type-small text-muted-foreground">{name}</span>
              <WorkCard {...sample} demo={demo} />
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}
