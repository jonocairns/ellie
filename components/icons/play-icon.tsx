import type { SVGProps } from "react";

/**
 * Solid play triangle with just-visible rounded corners (Ellie, 3 Dec
 * 2026). Sized by its className, e.g. `size-icon-small`; the triangle fills
 * the icon's height. It sits a little right of centre on purpose, so it
 * looks optically centred.
 */
export function PlayIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="-0.5 0 12 14" {...props}>
      <path
        d="M1 1 L11 7 L1 13 Z"
        stroke="currentColor"
        strokeLinejoin="round"
        strokeWidth={1.2}
      />
    </svg>
  );
}
