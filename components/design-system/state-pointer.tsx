/**
 * On a picture in the states table: how you'd get that state (Ellie, 16
 * Dec 2026). A cursor hand hovering or clicking, or a finger holding.
 * Pixelated, with a shadow, unlike anything else on the site, so it's
 * clearly not part of the component. The look is `.state-pointer` in
 * app/globals.css.
 */
export function StatePointer({
  kind,
  beside = false,
}: {
  kind: "hover" | "click" | "hold";
  /** To the right rather than lower right, when there's a tip underneath. */
  beside?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className="state-pointer"
      data-beside={beside || undefined}
      data-kind={kind}
    />
  );
}
