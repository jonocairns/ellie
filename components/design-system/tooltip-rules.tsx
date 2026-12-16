import { FactList } from "@/components/design-system/section";
import { motion } from "@/tokens/tokens";

const seconds = (ms: number) => `${ms / 1000}s`;

/**
 * The tooltip rule in short, under the icon buttons table (Ellie, 15 and
 * 16 Dec 2026), which shows every state (button-demo.tsx).
 */
export function TooltipRules() {
  return (
    <div className="grid grid-cols-1 gap-4">
      <h4 className="type-body-large font-semibold">Tooltip rules</h4>
      <FactList
        facts={[
          [
            "Opens",
            `Mouse resting ${seconds(motion.tooltip.hover)}, finger holding ${seconds(motion.tooltip.hold)}, or the Tab key`,
          ],
          [
            "Acts",
            "Click or tap the tooltip to do the same as the button; a contact button's copies the detail instead",
          ],
          [
            "Stays",
            `${seconds(motion.tooltip.stay)} after you move away; one at a time, always fully on screen`,
          ],
          [
            "Lines up",
            "With the button's left edge on the left of the page, its right edge on the right",
          ],
          ["Exception", "Menus that already open on hover don't need one"],
        ]}
      />
    </div>
  );
}
