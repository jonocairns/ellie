import { DevicePreview } from "@/components/design-system/device-preview";
import {
  Testimonial,
  type TestimonialProps,
} from "@/components/testimonial/testimonial";

const frame = "/design-system/frames/testimonials";
const modes = ["light", "dark"] as const;

/**
 * One testimonial, light and dark side by side, then the set from the
 * content files at desktop, tablet and phone width (three, two and one
 * columns). No state picker: a testimonial isn't clickable, so it only
 * has its resting look.
 */
export function TestimonialDemo({ sample }: { sample: TestimonialProps }) {
  return (
    <div className="grid gap-6">
      <div className="grid gap-6 desktop:grid-cols-2">
        {modes.map((mode) => (
          <div
            className={`${mode} rounded-large border border-border bg-background p-8 text-foreground`}
            key={mode}
          >
            <Testimonial {...sample} />
          </div>
        ))}
      </div>
      <DevicePreview height={640} name="Desktop" src={frame} width={1440} />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={900} name="Tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={844} name="Phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
