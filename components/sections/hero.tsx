import { ArrowDown, ArrowUpRight } from "lucide-react";
import { ProjectMedia } from "@/components/project-media";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";

const cinematic = projects.find(
  (project) => project.slug === "cinematic-code-lyrics",
);

const heroMedia = cinematic?.media
  ? {
      ...cinematic.media,
      src: "/images/cinematic-hero.webp",
      aspect: "4 / 5",
      alt: "Code being typed in a dark editor with a mint caret, from the Cinematic Code Lyrics preview",
      caption: "Cinematic Code Lyrics · v1.0.0",
    }
  : undefined;

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-16 pt-10 md:grid-cols-12 md:items-center md:gap-8 md:px-8 md:pb-20 md:pt-14 lg:min-h-[calc(100svh-72px)] lg:pb-24 lg:pt-16">
        <div className="hero-reveal md:col-span-7 lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
            Portfolio / 2026
            <span className="px-2 text-line-strong" aria-hidden="true">
              ·
            </span>
            Bekasi, Indonesia
          </p>

          <h1
            id="hero-title"
            className="mt-6 max-w-[13ch] font-serif text-[clamp(3.2rem,6.6vw,5.9rem)] leading-[0.92] tracking-[-0.035em] text-balance"
          >
            Building <span className="italic text-accent">software.</span>
            <br />
            Exploring <span className="italic">intelligence.</span>
          </h1>

          <p className="mt-7 max-w-[56ch] text-[17px] leading-[1.65] text-muted">
            {profile.intro}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center gap-2 bg-paper px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-accent"
            >
              See selected work
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex min-h-11 items-center gap-2 border border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              About
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="inline-flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              {profile.availability}
            </span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <span>{profile.focus.join(" · ")}</span>
          </div>
        </div>

        <div className="md:col-span-5 lg:col-span-4">
          {heroMedia ? (
            <ProjectMedia
              media={heroMedia}
              priority
              sizes="(min-width: 1024px) 32vw, (min-width: 768px) 40vw, 100vw"
            />
          ) : null}
          <div className="mt-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span>Selected frame</span>
            <span>Remotion / Shiki</span>
          </div>
        </div>
      </div>
    </section>
  );
}
