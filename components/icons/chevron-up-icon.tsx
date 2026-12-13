import type { SVGProps } from "react";

/**
 * An upward chevron that fills the icon's width (Lucide's only fills the
 * middle half, so it looked tiny in the back-to-top button). Rounded ends,
 * drawn in the text colour. Sized by its className, e.g. `size-icon-medium`.
 */
export function ChevronUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      viewBox="0 0 16 10"
      {...props}
    >
      <path d="M1.5 8.5 L8 2 L14.5 8.5" />
    </svg>
  );
}
