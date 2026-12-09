import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { resume } from "@/content/resume";
import { credentialTypeMeta } from "@/lib/credentials";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Professional web resume for Muhammad Azka Hafizh, Computing undergraduate at President University.",
  alternates: { canonical: "/resume" },
  openGraph: {
    type: "website",
    title: "Resume — Azka Hafizh",
    description:
      "Computing undergraduate building software, AI-assisted workflows, and creative technology.",
    url: "/resume",
  },
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="resume-title">
          <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 md:px-8 lg:pb-16 lg:pt-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              Resume
            </p>
            <h1
              id="resume-title"
              className="mt-5 max-w-[18ch] font-serif text-[clamp(2.8rem,6vw,5.5rem)] leading-[0.98] tracking-[-0.03em] text-balance"
            >
              Muhammad Azka Hafizh
            </h1>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              {resume.title} · {resume.location}
            </p>
            <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.65] text-muted">
              {resume.summary}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {resume.pdfPublished ? (
                <a
                  href={`/cv/${resume.pdfFileName}`}
                  download={resume.pdfFileName}
                  className="inline-flex min-h-11 items-center gap-2 border border-accent bg-accent-soft px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent transition-colors duration-200 hover:bg-accent hover:text-ink"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Download CV (PDF)
                </a>
              ) : (
                <span className="inline-flex min-h-11 items-center border border-line px-4 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                  PDF available on request
                </span>
              )}
              {resume.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
              <a
                href={`mailto:${resume.email}`}
                className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
              >
                {resume.email}
              </a>
            </div>
          </div>
        </section>

        <section aria-labelledby="resume-education-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <SectionHeading index="01" label="Education" title={<span id="resume-education-title">Education</span>} />
            <ol className="mt-8 grid gap-6 md:grid-cols-2">
              {resume.education.map((entry) => (
                <li key={entry.institution} className="border-t border-line pt-4">
                  <h3 className="font-serif text-xl leading-tight">{entry.institution}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {entry.program} · {entry.location}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    <time>{entry.period}</time>
                  </p>
                  {entry.detail ? (
                    <p className="mt-2 text-sm leading-[1.6] text-muted">{entry.detail}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="resume-skills-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <SectionHeading index="02" label="Skills" title={<span id="resume-skills-title">Technical skills</span>} />
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {resume.skills.map((group) => (
                <section key={group.label} aria-labelledby={`resume-skill-${group.label}`}>
                  <h3
                    id={`resume-skill-${group.label}`}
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
          </div>
        </section>

        <section aria-labelledby="resume-projects-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <SectionHeading index="03" label="Projects" title={<span id="resume-projects-title">Selected projects</span>} />
            <ol className="mt-8 border-t border-line">
              {resume.projects.map((project, index) => (
                <li key={project.slug} className="border-b border-line py-5">
                  <div className="grid gap-2 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-5">
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-serif text-[1.4rem] leading-tight">
                        <Link href={`/projects/${project.slug}`} className="transition-colors duration-200 hover:text-accent">
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-1 text-sm leading-[1.6] text-muted">{project.summary}</p>
                      <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {project.stack.join(" · ")}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:text-right">
                      {project.statusLabel}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="resume-experience-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <SectionHeading index="04" label="Experience" title={<span id="resume-experience-title">Experience</span>} />
            <ol className="mt-8 grid gap-6 md:grid-cols-2">
              {resume.experience.map((entry) => (
                <li key={`${entry.organization}-${entry.role}`} className="border-t border-line pt-4">
                  <h3 className="text-sm font-medium text-paper">{entry.role}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {entry.organization} · {entry.location}
                  </p>
                  <p className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                    <time>{entry.period}</time>
                  </p>
                  <p className="mt-2 text-sm leading-[1.6] text-muted">{entry.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="resume-credentials-title" className="border-t border-line">
          <div className="mx-auto max-w-[1320px] px-5 py-12 md:px-8 lg:py-16">
            <SectionHeading index="05" label="Credentials" title={<span id="resume-credentials-title">Selected credentials</span>} />
            <ol className="mt-8 border-t border-line">
              {resume.credentials.map((credential) => (
                <li key={credential.id} className="border-b border-line py-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                    <div className="min-w-0">
                      <h3 className="text-sm font-medium text-paper">{credential.title}</h3>
                      <p className="mt-1 text-sm text-muted">
                        {credential.issuer} · {credentialTypeMeta[credential.credentialType]}
                      </p>
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                      {credential.issueDate ?? credential.period ?? ""}
                    </span>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <Link
                href="/credentials"
                className="inline-flex min-h-11 items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:text-accent"
              >
                View all credentials
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
