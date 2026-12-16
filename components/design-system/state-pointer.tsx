/** Their shapes in pointers.svg; a hold is a cutout, drawn in CSS. */
const shapes = { hover: "arrow", click: "hand", hold: undefined, tap: "tap" } as const;

/**
 * On a picture in the states table: how you'd get that state (Ellie, 16
 * Dec 2026). An arrow cursor for hover, a hand for a click, and a
 * pink fingerprint for a finger: cut out of a circle for a hold, outlined
 * for a tap. Not how a real cursor works, but clearer in a still picture.
 * They look unlike the site's own icons, so
 * they're clearly not part of the component.
 *
 * Drawn from one file rather than as images, so the pixels stay sharp at
 * any size. The look is `.state-pointer` in app/globals.css.
 */
export function StatePointer({
  kind,
  onItem = false,
}: {
  kind: keyof typeof shapes;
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
      {shapes[kind] ? (
        <svg aria-hidden="true">
          <use href={`/assets/pointers.svg#${shapes[kind]}`} />
        </svg>
      ) : null}
    </span>
  );
}
