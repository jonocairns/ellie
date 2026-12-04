import { NavTab } from "@/components/nav/nav-tab";
import { WorkMenuPanel } from "@/components/nav/work-menu";
import { DevicePreview } from "@/components/styleguide/device-preview";
import type { NavGroup } from "@/lib/navigation";

const modes = ["light", "dark"] as const;
const frame = "/styleguide/frames/nav?path=/work/southern-cross";

/** Menu items that name the state they're frozen in. */
const stateGroup: NavGroup = {
  label: "Work",
  href: "/styleguide",
  children: [
    { label: "Rest", href: "/styleguide#nav-rest" },
    { label: "Current page", href: "/styleguide#nav-current" },
    { label: "Hover", href: "/styleguide#nav-hover" },
    { label: "Keyboard focus", href: "/styleguide#nav-focus" },
  ],
};

/**
 * The nav on /styleguide: every state frozen side by side in light and
 * dark mode, then the real header live at phone, tablet and desktop width.
 */
export function NavDemo() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <div
            className={`${mode} flex flex-wrap items-start justify-between gap-8 rounded-large border border-border bg-background p-8 text-foreground`}
            key={mode}
          >
            <ul className="grid gap-2">
              <li>
                <NavTab href="/styleguide#nav-rest">Rest</NavTab>
              </li>
              <li>
                <NavTab demo="hover" href="/styleguide#nav-hover">
                  Hover
                </NavTab>
              </li>
              <li>
                <NavTab demo="focus" href="/styleguide#nav-focus">
                  Focus
                </NavTab>
              </li>
              <li>
                <NavTab current href="/styleguide#nav-current">
                  Current
                </NavTab>
              </li>
            </ul>
            <WorkMenuPanel
              demo={{ 2: "hover", 3: "focus" }}
              group={stateGroup}
              path="/styleguide#nav-current"
            />
          </div>
        ))}
      </div>

      <DevicePreview
        height={440}
        src={`${frame}&open=work`}
        name="Desktop"
        width={1440}
      />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={640} src={frame} name="Tablet" width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview
            height={760}
            src={`${frame}&open=menu`}
            name="Phone"
            width={390}
          />
        </div>
      </div>
    </div>
  );
}
