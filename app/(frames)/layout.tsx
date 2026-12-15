import type { ReactNode } from "react";

import { FrameMode } from "@/components/design-system/frame-mode";

/** Pages shown inside the design system's device previews. */
export default function FramesLayout({ children }: { children: ReactNode }) {
  return <FrameMode>{children}</FrameMode>;
}
