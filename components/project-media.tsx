import Image from "next/image";
import type { ProjectMedia as ProjectMediaType } from "@/content/types";

export function ProjectMedia({
  media,
  preload = false,
  sizes,
  className = "",
  frameClassName = "",
  fit = "cover",
  aspect,
  intrinsicAspect = false,
  showCaption = true,
}: {
  media: ProjectMediaType;
  preload?: boolean;
  sizes: string;
  className?: string;
  frameClassName?: string;
  fit?: "cover" | "contain";
  aspect?: string;
  intrinsicAspect?: boolean;
  showCaption?: boolean;
}) {
  const frameAspect =
    aspect ??
    (intrinsicAspect ? `${media.width} / ${media.height}` : media.aspect);
  const fitClass = fit === "contain" ? "is-contain" : "is-cover";

  return (
    <figure className={`project-media-figure${className ? ` ${className}` : ""}`}>
      <div
        className={`project-media ${fitClass}${frameClassName ? ` ${frameClassName}` : ""}`}
        style={{ aspectRatio: frameAspect }}
      >
        {media.kind === "video" ? (
          <video
            className="project-media-el"
            controls
            preload="none"
            playsInline
            poster={media.poster}
            width={media.width}
            height={media.height}
            aria-label={media.alt}
          >
            <source src={media.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={media.src}
            alt={media.alt}
            fill
            preload={preload}
            loading={preload ? "eager" : "lazy"}
            fetchPriority={preload ? "high" : "auto"}
            sizes={sizes}
            className="project-media-el"
            style={{ objectPosition: media.objectPosition }}
          />
        )}
      </div>
      {showCaption && media.caption ? (
        <figcaption className="ph-figure-caption project-media-caption">
          <span>Fig.</span>
          <span>{media.caption}</span>
        </figcaption>
      ) : null}
    </figure>
  );
}
