import { DevicePreview } from "@/components/design-system/device-preview";
import { BackToTopButton } from "@/components/footer/back-to-top";

const modes = ["light", "dark"] as const;
const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const;
const frame = "/design-system/frames/footer";

/**
 * Footer and back-to-top on /design-system: the button's states frozen side
 * by side in light and dark mode, then the real footer live at desktop,
 * tablet and phone width.
 */
export function FooterDemo() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <ul
            className={`${mode} flex flex-wrap items-start gap-10 rounded-large border border-border bg-background p-8 text-foreground`}
            key={mode}
          >
            {states.map(({ name, demo }) => (
              <li className="grid justify-items-center gap-3" key={name}>
                <BackToTopButton demo={demo} />
                <span className="type-small text-muted-foreground">{name}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>

      <DevicePreview height={480} name="Desktop" src={frame} width={1440} />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={600} name="Tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={760} name="Phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
