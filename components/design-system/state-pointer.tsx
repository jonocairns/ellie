/**
 * On a picture in the states table: how you'd get that state (Ellie, 16
 * Dec 2026). A hand for a mouse, hovering or pressing, as in real life (the
 * thing itself shows which). Pink for a finger: a small see-through circle for
 * a tap, a bigger one with a fingerprint cut out of it for a hold. They look unlike the site's own
 * icons, so they're clearly not part of the component.
 *
 * The hand is drawn from a file rather than as an image, so its pixels
 * stay sharp at any size; the finger marks are drawn in CSS. The look is `.state-pointer` in app/globals.css.
 */
export function StatePointer({
  kind,
  onItem = false,
}: {
  kind: "hand" | "hold" | "tap";
  /** On the second item of an open list, not the middle of the picture. */
  onItem?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      className="state-pointer"
      data-kind={kind}
      data-on-item={onItem || undefined}
    >
      {kind === "hand" ? (
        <svg aria-hidden="true">
          <use href="/assets/pointers.svg#hand" />
        </svg>
      ) : null}
    </span>
  );
}
