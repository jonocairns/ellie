import { DevicePreview } from "@/components/design-system/device-preview";

const frame = "/design-system/frames/footer";

/**
 * The real footer and back-to-top button live at desktop, tablet and
 * phone width. The button's states are in the buttons table ("Floating
 * icon").
 */
export function FooterDemo() {
  return (
    <div className="grid grid-cols-1 gap-6">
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
