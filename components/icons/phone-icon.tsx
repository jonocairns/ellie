import type { SVGProps } from "react";

/**
 * Phone handset (Ellie's file, 14 Dec 2026; original in
 * assets/icons/phone.svg), drawn in the text colour. The drawing is
 * 21 × 26; its box is made square and the handset centred in it, so it
 * sizes like the LinkedIn icon, e.g. `size-icon-medium` inside a large
 * action button.
 */
export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg aria-hidden="true" fill="currentColor" viewBox="-2.5 0 26 26" {...props}>
      <path d="M2.07169 25.4503C5.54969 26.2683 9.02769 25.0403 9.02769 25.0403C12.5057 22.5853 14.7567 19.7213 15.9847 17.6753L16.3937 17.2653C17.6207 15.2193 19.8717 11.9463 20.8947 7.64929C20.8947 7.64929 20.4857 3.96629 18.4397 1.10229C15.9847 -0.739708 14.7567 0.283292 14.7567 0.283292L11.4827 4.98929C11.0737 5.60329 11.2787 6.42129 11.8917 6.83129L14.1427 8.26329C14.1427 8.26329 16.1887 8.87729 12.3017 14.8103C8.41369 20.5393 7.39069 18.6983 7.39069 18.6983L5.14069 17.2653C4.52669 16.8563 3.70769 17.0613 3.29869 17.6753L0.0256876 22.3803C0.0256876 22.1763 -0.384312 23.8133 2.07169 25.4503Z" />
    </svg>
  );
}
