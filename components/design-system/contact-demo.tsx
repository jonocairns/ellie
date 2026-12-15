"use client";

import { useState } from "react";

import {
  ContactButtons,
  type ContactDemoState,
  type ContactDetails,
} from "@/components/contact/contact-buttons";
import { DevicePreview } from "@/components/design-system/device-preview";
import { ModePair } from "@/components/design-system/mode-pair";
import { Select } from "@/components/select/select";

const frame = "/design-system/frames/contact";

const states = [
  { name: "Rest", demo: undefined },
  { name: "Hover", demo: "hover" },
  { name: "Pressed", demo: "pressed" },
  { name: "Focus", demo: "focus" },
  { name: "Tip hover", demo: "tip-hover" },
  { name: "Copied", demo: "copied" },
] as const satisfies { name: string; demo: ContactDemoState | undefined }[];

/**
 * The contact buttons on the contact band, light and dark side by side,
 * with the state dropdown (Ellie, 15 Dec 2026; the same as the buttons
 * demo). Rest is live: rest on a button, or hold it, to see the copy
 * label. Then live at tablet and phone width.
 */
export function ContactDemo({ details }: { details: ContactDetails }) {
  const [state, setState] = useState<(typeof states)[number]["name"]>("Rest");
  const demo = states.find(({ name }) => name === state)?.demo;

  return (
    <div className="grid gap-6">
      <Select
        label="Select state"
        onChange={setState}
        options={states.map(({ name }) => name)}
        value={state}
      />
      <ModePair onBand>
        {(mode) => (
          <div className={`${mode} rounded-large bg-contact-band px-8 pt-8 pb-16`}>
            <ContactButtons demo={demo} details={details} />
          </div>
        )}
      </ModePair>
      <div className="layout-grid gap-y-6">
        <div className="col-span-4 tablet:col-span-5 desktop:col-span-8">
          <DevicePreview height={320} device="tablet" src={frame} width={1000} />
        </div>
        <div className="col-span-4 tablet:col-span-3 desktop:col-span-4">
          <DevicePreview height={320} device="phone" src={frame} width={390} />
        </div>
      </div>
    </div>
  );
}
