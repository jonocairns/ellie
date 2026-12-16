const shapes = { hover: "arrow", click: "hand", finger: "finger" } as const;

/**
 * On a picture in the states table: how you'd get that state (Ellie, 16
 * Dec 2026). An arrow cursor for hover, a hand for a click, and a
 * fingerprint for a finger, just off to the side so the thing shows. Not how a real cursor works, but
 * clearer in a still picture. They look unlike the site's own icons, so
 * they're clearly not part of the component.
 *
 * Drawn from one file rather than as images, so the pixels stay sharp at
 * any size. The look is `.state-pointer` in app/globals.css.
 */
export function StatePointer({
  kind,
  beside = false,
  align = "start",
}: {
  kind: keyof typeof shapes;
  /** Higher up, when there's a tip underneath. */
  beside?: boolean;
  /** The side of the page the thing is on: a finger goes on the other
   *  side of it, so it never runs off the page. */
  align?: "start" | "end";
}) {
  return (
    <svg
      aria-hidden="true"
      className="state-pointer"
      data-align={align}
      data-beside={beside || undefined}
      data-kind={kind}
    >
      <use href={`/assets/pointers.svg#${shapes[kind]}`} />
    </svg>
  );
}
