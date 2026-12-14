import { type ClassValue, clsx } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

import { borderWidth } from "@/tokens/tokens";

/**
 * tailwind-merge drops the earlier of two classes it thinks clash. It
 * doesn't know our token names, so it would read `border-strong` as a
 * colour and drop it next to `border-contact-button`. Tell it the
 * border widths.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "border-w": [{ border: Object.keys(borderWidth) }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
