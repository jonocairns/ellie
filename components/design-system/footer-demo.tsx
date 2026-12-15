import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import { BackToTopButton } from "@/components/footer/back-to-top";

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
      <ModePair>
        {(mode) => (
          <ul
            className={`${mode} flex flex-wrap items-start gap-10 rounded-large border border-border bg-background p-8 text-foreground`}
          >
            {states.map(({ name, demo }) => (
              <li className="grid justify-items-center gap-3" key={name}>
                <BackToTopButton demo={demo} />
                <span className="type-small text-muted-foreground">{name}</span>
              </li>
            ))}
          </ul>
        )}
      </ModePair>

      <DevicePreview height={480} device="desktop" src={frame} width={1440} />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={600} device="tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={760} device="phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
