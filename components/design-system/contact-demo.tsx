import { DevicePreview } from "@/components/design-system/device-preview";

const frame = "/design-system/frames/contact";

/**
 * The contact buttons live on the contact band at tablet and phone width.
 * Their states are in the buttons table (Ellie, 15 Dec 2026).
 */
export function ContactDemo() {
  return (
    <div className="layout-grid gap-y-6">
      <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
        <DevicePreview device="tablet" height={320} src={frame} width={1000} />
      </div>
      <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
        <DevicePreview device="phone" height={320} src={frame} width={390} />
      </div>
    </div>
  );
}
