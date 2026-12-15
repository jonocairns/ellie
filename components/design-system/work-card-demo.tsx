import { WorkCard, type WorkCardProps } from "@/components/card/work-card";
import { ExamplePanel } from "@/components/design-system/example-panel";
import { StateTable } from "@/components/design-system/state-table";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const satisfies { name: string; demo: WorkCardProps["demo"] }[];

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

/** The card's real width in the table's pictures, in px. */
const pictureWidth = 320;

/**
 * The work card: every state in the states table, then a live one, real
 * size. The glass shows only over something colourful; on the plain page
 * it reads as the page colour.
 */
export function WorkCardDemo() {
  return (
    <ExamplePanel label="Work card" wide>
      <StateTable
        heights={false}
        label="Work card states"
        rows={[
          {
            name: "Work card",
            cells: states.map(({ name, demo }) => (
              <div key={name} style={{ width: pictureWidth }}>
                <WorkCard {...sample} demo={demo} />
              </div>
            )),
          },
        ]}
        // Small enough for all four to fit on desktop.
        scale={0.55}
        states={states.map(({ name }) => name)}
      />
      <div className="grid border-border border-t px-6 py-8 tablet:grid-cols-4">
        <div className="tablet:col-span-2 tablet:col-start-2">
          <WorkCard {...sample} />
        </div>
      </div>
    </ExamplePanel>
  );
}
