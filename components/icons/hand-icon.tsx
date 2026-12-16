import { Pointer } from "lucide-react";
import type { ComponentProps } from "react";

/** Little lines round the fingertip: a click or tap. */
const tapLines = "M8 -8v4M-1 -5l3 3M17 -5l-3 3";

/**
 * A hand on the thing it's pointing at (Ellie, 16 Dec 2026): hovering, or
 * clicking with `tap`. Lucide's hand, which has no version with lines, so
 * they're added here. Filled, with an outline in the page colour, so it
 * stands out on anything. For the design system's pictures.
 */
export function HandIcon({
  tap = false,
  ...props
}: { tap?: boolean } & ComponentProps<"svg">) {
  return (
    <svg
      aria-hidden="true"
      data-tap={tap || undefined}
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="-4 -10 30 34"
      {...props}
    >
      <Pointer className="stroke-background" height={24} strokeWidth={5} width={24} />
      {/* Lucide's hand is an outline: this fills it in. */}
      <path
        className="fill-background"
        d="M6 14V4a2 2 0 0 1 4 0v4l2-1 2 1.5 2-.5 2 2 4 1v3a8 8 0 0 1-8 8h-2l-4-1-6-6 1-2z"
      />
      <Pointer className="stroke-foreground" height={24} strokeWidth={2} width={24} />
      {tap ? (
        <>
          <path className="stroke-background" d={tapLines} strokeWidth={5} />
          <path className="stroke-foreground" d={tapLines} strokeWidth={2} />
        </>
      ) : null}
    </svg>
  );
}
