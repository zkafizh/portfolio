import { SectionHeading } from "@/components/section-heading";
import { caseStudies } from "@/content/case-studies";
import { systemsCaseStudy } from "@/content/projects";

export function Systems() {
  const caseStudy = systemsCaseStudy
    ? caseStudies[systemsCaseStudy.slug]
    : undefined;

  if (!caseStudy) return null;

  return (
    <section id="systems" aria-labelledby="systems-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:py-24">
        <SectionHeading
          index="04"
          label="Systems"
          title={
            <span id="systems-title">The workspace behind the work.</span>
          }
          lede={caseStudy.lede}
        />

        <div className="mt-10 grid gap-8 md:grid-cols-12 md:gap-10 lg:mt-14 lg:gap-12">
          <div className="md:col-span-7">
            {caseStudy.sections?.map((section) => (
              <section
                key={section.title}
                className="border-t border-line py-6 first:border-t-0 first:pt-0"
              >
                <h3 className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                  {section.title}
                </h3>
                <div className="mt-3 space-y-3">
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-[62ch] text-[16px] leading-[1.65] text-muted"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
            <p className="mt-6 max-w-[62ch] border-t border-line pt-4 font-mono text-[11px] uppercase leading-[1.7] tracking-[0.1em] text-muted">
              {systemsCaseStudy?.note}
            </p>
          </div>

          <div className="md:col-span-4 md:col-start-9">
            <p className="border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Workspace manifest
            </p>
            <dl>
              {caseStudy.metrics?.map((metric) => (
                <div
                  key={metric.label}
                  className="border-b border-line py-5"
                >
                  <dd className="font-serif text-[clamp(2.4rem,4vw,3.5rem)] leading-none tracking-[-0.02em]">
                    {metric.value}
                  </dd>
                  <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                    {metric.label}
                  </dt>
                </div>
              ))}
            </dl>
            <p className="mt-5 font-mono text-[11px] uppercase leading-[1.7] tracking-[0.1em] text-muted">
              Sanitized view. No private paths, credentials, or transcripts.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
