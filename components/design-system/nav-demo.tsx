import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import { NavTab } from "@/components/nav/nav-tab";
import { WorkMenuPanel } from "@/components/nav/work-menu";
import type { NavGroup } from "@/lib/navigation";

const frame = "/design-system/frames/nav?path=/work/southern-cross";

/** Menu items that name the state they're frozen in. */
const stateGroup: NavGroup = {
  label: "Work",
  href: "/design-system/components#nav",
  children: [
    { label: "Rest", href: "/design-system/components#nav-rest" },
    { label: "Current page", href: "/design-system/components#nav-current" },
    { label: "Hover", href: "/design-system/components#nav-hover" },
    { label: "Keyboard focus", href: "/design-system/components#nav-focus" },
  ],
};

/**
 * The nav on /design-system: every state frozen side by side in light and
 * dark mode, then the real header live at phone, tablet and desktop width.
 */
export function NavDemo() {
  return (
    <div className="grid gap-6">
      <ModePair>
        {(mode) => (
          <div
            className={`${mode} flex flex-wrap items-start justify-between gap-8 rounded-large border border-border bg-background p-8 text-foreground`}
          >
            <ul className="grid gap-2">
              <li>
                <NavTab href="/design-system/components#nav-rest">Rest</NavTab>
              </li>
              <li>
                <NavTab demo="hover" href="/design-system/components#nav-hover">
                  Hover
                </NavTab>
              </li>
              <li>
                <NavTab demo="focus" href="/design-system/components#nav-focus">
                  Focus
                </NavTab>
              </li>
              <li>
                <NavTab current href="/design-system/components#nav-current">
                  Current
                </NavTab>
              </li>
            </ul>
            <WorkMenuPanel
              demo={{ 2: "hover", 3: "focus" }}
              group={stateGroup}
              path="/design-system/components#nav-current"
            />
          </div>
        )}
      </ModePair>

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
