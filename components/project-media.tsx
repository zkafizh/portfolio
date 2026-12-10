import Image from "next/image";
import type { ProjectMedia as ProjectMediaType } from "@/content/types";

export function ProjectMedia({
  media,
  priority = false,
  sizes,
  className = "",
}: {
  media: ProjectMediaType;
  priority?: boolean;
  sizes: string;
  className?: string;
}) {
  return (
    <figure className={className}>
      <div
        className="project-media relative overflow-hidden border border-line bg-surface"
        style={{ aspectRatio: media.aspect }}
      >
        {media.kind === "video" ? (
          <video
            className="h-full w-full object-cover"
            controls
            preload="none"
            playsInline
            poster={media.poster}
            aria-label={media.alt}
          >
            <source src={media.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes={sizes}
            className="object-cover"
            style={{ objectPosition: media.objectPosition }}
          />
        )}
      </div>
      {media.caption ? (
        <figcaption className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          {media.caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
