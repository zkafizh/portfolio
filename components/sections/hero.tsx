import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroTerminal } from "@/components/hero-terminal";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="border-b border-line">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 pb-12 pt-8 md:grid-cols-12 md:items-center md:gap-8 md:px-8 md:pb-16 md:pt-12 lg:min-h-[calc(100svh-72px)] lg:pb-16 lg:pt-12">
        <div className="hero-reveal md:col-span-6 lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-2">
            <p className="font-serif text-[1.6rem] leading-none tracking-[-0.02em] text-paper">
              {profile.name}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Portfolio 2026 · Bekasi
            </p>
          </div>
          <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Computing student at President University
          </p>

          <h1
            id="hero-title"
            className="mt-7 max-w-[15ch] font-serif text-[clamp(3.2rem,6.6vw,5.9rem)] leading-[0.92] tracking-[-0.035em] text-balance"
          >
            <span className="block">
              Building <span className="italic text-accent">software.</span>
            </span>
            <span className="block">
              Exploring <span className="italic">intelligence.</span>
            </span>
          </h1>

          <p className="mt-6 max-w-[56ch] text-[17px] leading-[1.65] text-muted">
            {profile.intro}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center gap-2 bg-paper px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-ink transition-colors duration-200 hover:bg-accent active:translate-y-px"
            >
              Explore my work
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 border border-line px-4 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
            >
              View GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href="#about"
              className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-paper"
            >
              About me
            </a>
            <a
              href="/resume"
              className="inline-flex min-h-11 items-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted underline decoration-line-strong underline-offset-4 transition-colors duration-200 hover:text-paper"
            >
              Resume
            </a>
          </div>

          <div className="mt-8 flex flex-col gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            <span className="inline-flex items-center gap-2">
              <span
                className="h-1.5 w-1.5 rounded-full bg-success"
                aria-hidden="true"
              />
              {profile.availability}
            </span>
            <span>{profile.focus.join(" · ")}</span>
          </div>
        </div>

        <div className="hero-reveal md:col-span-6 lg:col-span-5">
          <HeroTerminal />
        </div>
      </div>
    </section>
  );
}
