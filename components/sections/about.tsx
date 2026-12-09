import Image from "next/image";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/content/profile";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 lg:py-28">
        <SectionHeading
          index="02"
          label="About"
          title={<span id="about-title">A builder with an editor&apos;s eye.</span>}
          lede="The short version: I like systems that can be read, tested, and explained without a diagram full of hand-waving."
        />

        <div className="mt-14 grid gap-10 md:grid-cols-12 md:gap-10 lg:mt-20 lg:gap-12">
          <div className="md:col-span-4">
            <div className="relative aspect-[3/4] overflow-hidden bg-surface">
              <Image
                src="/images/portrait.webp"
                alt="Muhammad Azka Hafizh"
                fill
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 33vw, 100vw"
                className="object-cover grayscale"
              />
            </div>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              Bekasi, Indonesia · 2026
            </p>
          </div>

          <div className="md:col-span-8">
            <p className="max-w-[54ch] font-serif text-[clamp(1.8rem,2.8vw,2.7rem)] leading-[1.08] tracking-[-0.02em] text-paper">
              {profile.about[0]}
            </p>
            <p className="mt-6 max-w-[62ch] text-[17px] leading-[1.65] text-muted">
              {profile.about[1]}
            </p>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {profile.skills.map((group) => (
                <section key={group.label} aria-labelledby={`skill-${group.label}`}>
                  <h3
                    id={`skill-${group.label}`}
                    className="border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-accent"
                  >
                    {group.label}
                  </h3>
                  <ul className="mt-3 space-y-1.5 text-sm leading-[1.5] text-muted">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-2">
              <section aria-labelledby="education-title">
                <h3
                  id="education-title"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Education
                </h3>
                <ol className="mt-4 space-y-6">
                  {profile.education.map((entry) => (
                    <li key={entry.institution}>
                      <p className="text-sm font-medium text-paper">
                        {entry.institution}
                      </p>
                      <p className="mt-1 text-sm leading-[1.5] text-muted">
                        {entry.program}
                      </p>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        <time>{entry.period}</time> · {entry.location}
                      </p>
                      {entry.detail ? (
                        <p className="mt-2 text-sm leading-[1.55] text-muted">
                          {entry.detail}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ol>
              </section>

              <section aria-labelledby="experience-title">
                <h3
                  id="experience-title"
                  className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
                >
                  Experience
                </h3>
                <ol className="mt-4 space-y-6">
                  {profile.experience.map((entry) => (
                    <li key={entry.organization}>
                      <p className="text-sm font-medium text-paper">
                        {entry.role}
                      </p>
                      <p className="mt-1 text-sm leading-[1.5] text-muted">
                        {entry.organization}
                      </p>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        <time>{entry.period}</time> · {entry.location}
                      </p>
                      <p className="mt-2 text-sm leading-[1.55] text-muted">
                        {entry.detail}
                      </p>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
