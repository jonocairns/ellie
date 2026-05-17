import { cn } from "@/lib/utils";

type ArtifactFrameProps = {
  alt: string;
  caption: string;
  className?: string;
  height: number;
  imageClassName?: string;
  src: string;
  title: string;
  width: number;
};

export function ArtifactFrame({
  alt,
  caption,
  className,
  height,
  title,
  width,
}: ArtifactFrameProps) {
  return (
    <figure className={cn("group", className)}>
      <div className="overflow-hidden rounded-lg border border-border bg-surface-raised p-3 shadow-sm sm:p-5">
        <div
          className="relative w-full overflow-hidden rounded-md border border-border/60 bg-gradient-to-br from-surface-subtle via-surface-raised to-surface-subtle"
          style={{ aspectRatio: `${width} / ${height}` }}
        >
          <div
            aria-hidden="true"
            className="-top-16 -right-12 absolute h-56 w-56 rounded-full bg-accent/20 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="-bottom-20 -left-16 absolute h-64 w-64 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-8 text-center">
            <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[0.65rem] font-semibold text-accent uppercase tracking-[0.18em]">
              Preview placeholder
            </span>
            <h4 className="max-w-2xl font-serif text-2xl leading-tight tracking-normal sm:text-3xl">
              {title}
            </h4>
            <p className="max-w-md text-muted-foreground text-sm leading-6">{alt}</p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 max-w-3xl text-muted-foreground text-sm leading-6">
        <span className="font-semibold text-foreground">{title}.</span> {caption}
      </figcaption>
    </figure>
  );
}
