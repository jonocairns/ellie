import Image from "next/image";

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
  imageClassName,
  src,
  title,
  width,
}: ArtifactFrameProps) {
  return (
    <figure className={cn("group", className)}>
      <div className="overflow-x-auto rounded-lg border border-border bg-surface-raised p-3 shadow-sm sm:p-5">
        <Image
          alt={alt}
          className={cn(
            "h-auto w-full min-w-[34rem] max-w-none rounded-md sm:min-w-0",
            imageClassName,
          )}
          height={height}
          loading="eager"
          quality={90}
          sizes="(min-width: 1180px) 1140px, calc(100vw - 2.5rem)"
          src={src}
          width={width}
        />
      </div>
      <figcaption className="mt-4 max-w-3xl text-muted-foreground text-sm leading-6">
        <span className="font-semibold text-foreground">{title}.</span> {caption}
      </figcaption>
    </figure>
  );
}
