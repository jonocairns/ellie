import { ContactButtons } from "@/components/contact/contact-buttons";
import { DevicePreview } from "@/components/design-system/device-preview";
import { sampleContactDetails as details } from "@/lib/contact";

const frame = "/design-system/frames/contact";

const modes = ["light", "dark"] as const;
const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
] as const;

/**
 * The contact buttons on the contact band, light and dark: each state
 * frozen (hover shows the details label), then a live row to try, then
 * live at tablet and phone width, where holding a button shows its label.
 */
export function ContactDemo() {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <ul
            className={`${mode} grid gap-8 rounded-large bg-contact-band px-8 pt-8 pb-16`}
            key={mode}
          >
            {states.map(({ name, demo }) => (
              <li className="grid gap-3" key={name}>
                <span className="dark type-small text-foreground">{name}</span>
                <ContactButtons demo={demo} details={details} />
              </li>
            ))}
            <li className="grid gap-3">
              <span className="dark type-small text-foreground">
                Try it: hover, click or Tab
              </span>
              <ContactButtons details={details} />
            </li>
          </ul>
        ))}
      </div>
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={320} name="Tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={320} name="Phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
