import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import { borderWidth, modeOpacity, opacity } from "@/tokens/tokens";

/**
 * tailwind-merge drops the earlier of two classes it thinks clash. It
 * doesn't know our token names, so it would read `border-strong` as a
 * colour and drop it next to `border-contact-button`. Tell it the
 * border widths, for all sides and each side, and the opacities, so
 * `opacity-100` can replace `opacity-disabled`.
 */
const widths = Object.keys(borderWidth);
const opacities = [...Object.keys(opacity), ...Object.keys(modeOpacity)];

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      opacity: [{ opacity: opacities }],
      "border-w": [{ border: widths }],
      "border-w-x": [{ "border-x": widths }],
      "border-w-y": [{ "border-y": widths }],
      "border-w-t": [{ "border-t": widths }],
      "border-w-r": [{ "border-r": widths }],
      "border-w-b": [{ "border-b": widths }],
      "border-w-l": [{ "border-l": widths }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
