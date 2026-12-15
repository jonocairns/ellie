export type TestimonialProps = {
  name: string;
  /** Their role when we worked together. */
  role: string;
  quote: string;
};

/**
 * One testimonial (Ellie, 15 Dec 2026, option C): the quote first, in
 * body-large and the main text colour, with the name and role under it
 * in small text. On a frosted glass tile like the work card, with the
 * `low` shadow. It isn't a link, so it has no hover or press states
 * (only clickable things react). The glass shows only over something
 * colourful; on the plain page it reads as the page colour.
 */
export function Testimonial({ name, role, quote }: TestimonialProps) {
  return (
    <figure className="glass grid gap-4 rounded-medium p-6 text-card-foreground shadow-low">
      <blockquote className="type-body-large">
        <p>“{quote}”</p>
      </blockquote>
      <figcaption className="type-small">
        <span className="font-semibold">{name}</span>
        <span className="text-muted-foreground"> · {role}</span>
      </figcaption>
    </figure>
  );
}

/**
 * Testimonials in columns: one on phones, two on tablets, three on
 * desktops, like the live site. Each tile keeps its own height and the
 * columns fill top to bottom, so tiles of different lengths pack
 * neatly with an even gap.
 */
export function TestimonialGrid({
  testimonials,
}: {
  testimonials: TestimonialProps[];
}) {
  return (
    <ul className="columns-1 gap-x-6 tablet:columns-2 desktop:columns-3">
      {testimonials.map((testimonial) => (
        <li className="mb-6 break-inside-avoid" key={testimonial.name}>
          <Testimonial {...testimonial} />
        </li>
      ))}
    </ul>
  );
}
