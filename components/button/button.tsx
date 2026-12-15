import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Every button on the site (M3, December 2026). Five variants, all built
 * from existing tokens:
 *
 * - `primary`: a button with words, e.g. "View CV". Filled with
 *   `accent-strong` (the darker orange), because light text on the
 *   lighter `action` orange fails contrast (M2 rule).
 * - `secondary`: a button with words that matters less than the primary
 *   beside it (Ellie, 15 Dec 2026). The same size and colours as
 *   `primary`, but outlined: no fill at rest, it fills on hover, focus
 *   and press, and shrinks a little while pressed, like `outline`.
 * - `action`: an icon-only button filled with `action` (orange in light
 *   mode; white in dark, 80% at rest), e.g. play and back to top. Needs an
 *   aria-label.
 * - `outline`: the contact buttons on the contact band (Ellie, 14 Dec
 *   2026): a `strong`-width ring in `contact-button` (lighter orange in light mode,
 *   white in dark) that fades to filled over the base duration on hover,
 *   focus and press, lifts with the `high` shadow and shrinks a little
 *   while pressed (`press` motion pattern). Only for the contact band;
 *   no state layer (the fill is the hover). Needs an aria-label.
 * - `quiet`: no fill. Small has words and a chevron: small capitals in
 *   the text colour, orange chevron, whichever side it's on ("View case
 *   study" after, "Back to portfolio" before; one style for both since
 *   15 Dec 2026). Large is the nav's round menu button (spacing 10
 *   square), in the colour of the text around it.
 *
 * Shared behaviour: hover fades in the state layer (6% black over the
 * button's own colour); filled buttons also lift with the `button-hover`
 * shadow, none at rest, and press down on click or tap (the closer,
 * darker `pressed` shadow). Keyboard focus shows the standard focus ring.
 * Disabled buttons fade to `opacity-disabled` (16%) and ignore hover.
 *
 * Use `asChild` to make a link look like a button:
 * `<Button asChild><a href="...">View CV</a></Button>`.
 */
const buttonVariants = cva(
  [
    "state-layer inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
    "disabled:pointer-events-none disabled:opacity-disabled",
    "aria-disabled:pointer-events-none aria-disabled:opacity-disabled",
  ],
  {
    variants: {
      variant: {
        primary:
          "rounded-medium bg-accent-strong type-body-large font-semibold text-accent-strong-foreground",
        secondary: [
          "press-shrink press-shrink-slow rounded-medium bg-transparent type-body-large font-semibold text-accent-strong after:hidden",
          // The outline is drawn inside, so it's exactly the primary's size.
          "before:pointer-events-none before:absolute before:inset-0 before:rounded-medium before:border-strong before:border-accent-strong",
          "hover:bg-accent-strong hover:text-accent-strong-foreground hover:shadow-button-hover",
          "focus-visible:bg-accent-strong focus-visible:text-accent-strong-foreground",
          "active:bg-accent-strong active:text-accent-strong-foreground active:shadow-pressed",
          "data-[demo]:bg-accent-strong data-[demo]:text-accent-strong-foreground",
          "data-[demo=hover]:shadow-button-hover data-[demo=pressed]:shadow-pressed",
        ],
        action: "action-rest rounded-round bg-action text-action-foreground",
        outline: [
          "press-shrink press-shrink-slow rounded-round border-strong border-contact-button bg-transparent text-contact-button after:hidden",
          "hover:bg-contact-button hover:text-contact-button-foreground hover:shadow-high",
          "focus-visible:bg-contact-button focus-visible:text-contact-button-foreground focus-visible:ring-offset-contact-band",
          "active:bg-contact-button active:text-contact-button-foreground active:shadow-pressed",
          "data-[demo]:bg-contact-button data-[demo]:text-contact-button-foreground",
          "data-[demo=hover]:shadow-high data-[demo=pressed]:shadow-pressed data-[demo=focus]:ring-offset-contact-band",
        ],
        quiet: "state-layer-quiet rounded-round",
      },
      size: {
        /** Hugs the icon or words. */
        small: "",
        /** Bigger target, e.g. back to top. */
        large: "",
      },
      /**
       * Floats over the page, e.g. back to top (Ellie, 14 Dec 2026): a
       * `medium` shadow at rest, `high` on hover, so it stands off the
       * content scrolling under it. Others have no shadow at rest.
       */
      floating: { true: "", false: "" },
    },
    compoundVariants: [
      { variant: ["primary", "secondary"], class: "px-6 py-4" },
      { variant: "action", size: "small", class: "px-4 py-2 [&_svg]:size-icon-small" },
      {
        variant: "action",
        size: "large",
        class: "size-action-large [&_svg]:size-icon-medium",
      },
      {
        variant: "outline",
        size: "large",
        // Bigger for fingers below desktop width: the phone back-to-top
        // size (Ellie, 15 Dec 2026).
        class:
          "size-action-xlarge [&_svg]:size-icon-large desktop:size-action-large desktop:[&_svg]:size-icon-medium",
      },
      {
        variant: "quiet",
        size: "small",
        class:
          "px-3 py-2 type-x-small font-semibold uppercase text-foreground [&_svg]:size-icon-small [&_svg]:text-accent",
      },
      // The nav's menu buttons (phone and tablet, About this site): spacing 10
      // round, icon centred. Was its own NavIconButton until 14 Dec 2026.
      { variant: "quiet", size: "large", class: "size-10 [&_svg]:size-icon-medium" },
      // Filled buttons lift on hover and press down on click or tap;
      // quiet ones have no edge to lift, and change colour at once (the
      // nav's menu icon turns orange the moment it becomes a cross).
      {
        variant: ["primary", "action"],
        floating: false,
        class: "transition duration-fast",
      },
      {
        variant: ["primary", "action"],
        floating: false,
        class:
          "shadow-none hover:shadow-button-hover data-[demo=hover]:shadow-button-hover",
      },
      {
        variant: ["primary", "action"],
        floating: true,
        // Floating buttons also shrink a little while pressed (Ellie, 14 Dec 2026).
        class:
          "press-shrink shadow-medium hover:shadow-high data-[demo=hover]:shadow-high",
      },
      {
        variant: ["primary", "action"],
        class: "active:shadow-pressed data-[demo=pressed]:shadow-pressed",
      },
    ],
    defaultVariants: { variant: "primary", size: "small", floating: false },
  },
);

/** Look-only states frozen for /design-system (`data-demo`). */
type DemoState = "hover" | "focus" | "pressed";

export type ButtonProps = ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean;
    demo?: DemoState;
  };

export function Button({
  asChild = false,
  className,
  demo,
  floating,
  size,
  variant,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";

  return (
    <Component
      className={cn(buttonVariants({ variant, size, floating }), className)}
      data-demo={demo}
      {...(asChild ? {} : { type: "button" })}
      {...props}
    />
  );
}
