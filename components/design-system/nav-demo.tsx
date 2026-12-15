import { DevicePreview } from "@/components/design-system/device-preview";
import { ExamplePanel } from "@/components/design-system/example-panel";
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
 * the real header live at phone, tablet and desktop width.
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

      <DevicePreview
        height={440}
        src={`${frame}&open=work`}
        device="desktop"
        width={1440}
      />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={640} src={frame} device="tablet" width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview
            height={760}
            src={`${frame}&open=menu`}
            device="phone"
            width={390}
          />
        </div>
      </div>
    </div>
  );
}
