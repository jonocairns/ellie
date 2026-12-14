import type { SVGProps } from "react";

/**
 * Envelope (Ellie's file, 14 Dec 2026; original in assets/icons/email.svg),
 * drawn in the text colour. The drawing is 22 × 17; its box is made square
 * and the envelope centred in it, so it sizes like the LinkedIn icon, e.g.
 * `size-icon-medium` inside a large action button.
 */
export function EmailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="0 -2.7 22 22" {...props}>
      <path d="M0.355 0.785L10.409 6.654C10.481 6.696 10.571 6.696 10.643 6.654L20.698 0.785C20.358 0.309 19.805 0 19.181 0H1.871C1.247 0 0.694 0.309 0.355 0.785ZM21.053 2.765L11.578 8.296C10.927 8.676 10.125 8.676 9.475 8.296L0 2.765V14.684C0 15.731 0.838 16.579 1.871 16.579H19.181C20.215 16.579 21.052 15.731 21.052 14.684L21.053 2.765Z" />
    </svg>
  );
}
