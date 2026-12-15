import { ExamplePanel } from "@/components/design-system/example-panel";
import { LayoutPreview } from "@/components/design-system/layout-preview";
import { StateTable, type StateTableRow } from "@/components/design-system/state-table";
import { type DemoState, NavTab } from "@/components/nav/nav-tab";
import { WorkMenuLink } from "@/components/nav/work-menu";

const frame = "/design-system/frames/nav?path=/work/southern-cross";

const states = [
  { name: "Rest" },
  { name: "Hover", demo: "hover" },
  { name: "Focus", demo: "focus" },
  { name: "Current page", current: true },
] as const satisfies { name: string; demo?: DemoState; current?: boolean }[];

const rows: StateTableRow[] = [
  {
    name: "Tab",
    cells: states.map((state) => (
      <NavTab
        current={"current" in state}
        demo={"demo" in state ? state.demo : undefined}
        href="/work"
        key={state.name}
      >
        Work
      </NavTab>
    )),
  },
  {
    name: "Menu item",
    cells: states.map((state) => (
      <WorkMenuLink
        demo={"demo" in state ? state.demo : undefined}
        href="/work/southern-cross"
        key={state.name}
        label="Southern Cross"
        page={"current" in state}
      />
    )),
  },
];

/**
 * The nav in the component library: every state in the states table, then
 * the real header, live.
 */
export function NavDemo() {
  return (
    <div className="grid grid-cols-1 gap-6">
      <ExamplePanel label="Header states" wide>
        <StateTable
          label="Header states"
          rows={rows}
          states={states.map(({ name }) => name)}
        />
      </ExamplePanel>

      <LayoutPreview
        heights={{ desktop: 640, tablet: 640, phone: 760 }}
        label="Header"
        src={{
          desktop: `${frame}&open=work`,
          tablet: frame,
          phone: `${frame}&open=menu`,
        }}
      />
    </div>
  );
}
