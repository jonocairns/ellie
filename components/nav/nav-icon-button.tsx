import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

/**
 * Round icon-only button in the nav bar (menu, light/dark). Hover uses the
 * state layer, like every button. Needs an aria-label.
 * TODO(M3 buttons): fold into the button component as a variant.
 */
export function NavIconButton({ className, ...props }: ComponentProps<"button">) {
  return (
    <button
      className={cn(
        "state-layer state-layer-quiet inline-flex size-10 shrink-0 items-center justify-center rounded-round text-foreground",
        className,
      )}
      type="button"
      {...props}
    />
  );
}
