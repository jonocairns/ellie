import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import {
  Testimonial,
  type TestimonialProps,
} from "@/components/testimonial/testimonial";

const frame = "/design-system/frames/testimonials";

/**
 * One testimonial, light and dark side by side, then the set from the
 * content files at desktop, tablet and phone width (three, two and one
 * columns). No state picker: a testimonial isn't clickable, so it only
 * has its resting look.
 */
export function TestimonialDemo({ sample }: { sample: TestimonialProps }) {
  return (
    <div className="grid gap-6">
      <ModePair>
        {(mode) => (
          <div
            className={`${mode} rounded-large border border-border bg-background p-8 text-foreground`}
          >
            <Testimonial {...sample} />
          </div>
        )}
      </ModePair>
      <DevicePreview height={640} device="desktop" src={frame} width={1440} />
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={900} device="tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={844} device="phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
