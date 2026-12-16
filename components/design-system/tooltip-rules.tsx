import { FactList } from "@/components/design-system/section";
import { motion } from "@/tokens/tokens";

const seconds = (ms: number) => `${ms / 1000}s`;

/**
 * The tooltip rule in short, for the style guide (Ellie, 15 and 16 Dec
 * 2026). What it looks like in every state is in the buttons table, in the
 * component library (button-demo.tsx).
 */
export function TooltipRules() {
  return (
    <FactList
      facts={[
        [
          "Which buttons",
          "Ones whose look doesn't say what they do: icons, and the logo. Not buttons with words, or menus that already open on hover.",
        ],
        [
          "Opens",
          `Mouse resting ${seconds(motion.tooltip.hover)}, finger holding ${seconds(motion.tooltip.hold)}, or the Tab key`,
        ],
        [
          "Acts",
          "Click or tap the tooltip; the button itself always works straight away",
        ],
        [
          "Stays",
          `${seconds(motion.tooltip.stay)} after you move away; one at a time, always fully on screen`,
        ],
        [
          "Lines up",
          "With the button's left edge on the left of the page, its right edge on the right",
        ],
      ]}
    />
  );
}
