import { DevicePreview } from "@/components/design-system/device-preview";
import { ExamplePanel } from "@/components/design-system/example-panel";
import {
  Testimonial,
  type TestimonialProps,
} from "@/components/testimonial/testimonial";

const frame = "/design-system/frames/testimonials";

/**
 * One testimonial, then the set from the
 * content files at desktop, tablet and phone width (three, two and one
 * columns). No states table: a testimonial isn't clickable, so it only
 * has its resting look.
 */
export function TestimonialDemo({ sample }: { sample: TestimonialProps }) {
  return (
    <div className="grid grid-cols-1 gap-6">
      <ExamplePanel className="p-8" label="Testimonial">
        <Testimonial {...sample} />
      </ExamplePanel>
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
