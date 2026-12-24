import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { resume } from "@/content/resume";
import { credentialTypeMeta } from "@/lib/credentials";
import { defaultOgImage } from "@/lib/seo";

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
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary",
    title: "Resume — Azka Hafizh",
    description:
      "Computing undergraduate building software, AI-assisted workflows, and creative technology.",
    images: [defaultOgImage.url],
  },
};

export default function ResumePage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="resume-title" className="page-hero">
          <div className="page-wrap">
            <p className="ph-folio">
              Resume <span aria-hidden="true">/</span> Web
            </p>
            <h1 id="resume-title" className="page-title">
              Muhammad Azka <em>Hafizh.</em>
            </h1>
            <p className="page-sub resume-role">
              {resume.title} · {resume.location}
            </p>
            <p className="page-lede">{resume.summary}</p>

            <div className="page-actions">
              {resume.pdfPublished ? (
                <a
                  href={`/cv/${resume.pdfFileName}`}
                  download={resume.pdfFileName}
                  className="ph-btn ph-btn-primary"
                >
                  <Download aria-hidden="true" />
                  Download Public CV (PDF)
                </a>
              ) : (
                <span className="ph-btn ph-btn-secondary">
                  Public CV available on request
                </span>
              )}
              {resume.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="ph-btn ph-btn-secondary"
                >
                  {link.label}
                  <ArrowUpRight aria-hidden="true" />
                </a>
              ))}
              <a href={`mailto:${resume.email}`} className="ph-link-quiet">
                {resume.email}
              </a>
            </div>
          </div>
        </section>

        <section
          aria-labelledby="resume-education-title"
          className="page-section"
        >
          <div className="page-wrap">
            <SectionHeading
              index="01"
              label="Education"
              title={<span id="resume-education-title">Education</span>}
            />
            <ol className="res-grid">
              {resume.education.map((entry) => (
                <li key={entry.institution} className="res-entry">
                  <h3>{entry.institution}</h3>
                  <p className="res-sub">
                    {entry.program} · {entry.location}
                  </p>
                  <p className="res-meta">
                    <time>{entry.period}</time>
                  </p>
                  {entry.detail ? (
                    <p className="res-detail">{entry.detail}</p>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section aria-labelledby="resume-skills-title" className="page-section">
          <div className="page-wrap">
            <SectionHeading
              index="02"
              label="Skills"
              title={<span id="resume-skills-title">Technical skills</span>}
            />
            <div className="res-skills">
              {resume.skills.map((group) => (
                <section
                  key={group.label}
                  aria-labelledby={`resume-skill-${group.label}`}
                >
                  <h3
                    id={`resume-skill-${group.label}`}
                    className="res-skill-title"
                  >
                    {group.label}
                  </h3>
                  <ul className="res-skill-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        </section>

        <section
          aria-labelledby="resume-projects-title"
          className="page-section"
        >
          <div className="page-wrap">
            <SectionHeading
              index="03"
              label="Projects"
              title={<span id="resume-projects-title">Selected projects</span>}
            />
            <ol className="res-projects">
              {resume.projects.map((project, index) => (
                <li key={project.slug} className="res-project">
                  <span className="res-project-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="res-project-body">
                    <h3>
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="res-detail">{project.summary}</p>
                    <p className="res-stack">{project.stack.join(" · ")}</p>
                  </div>
                  <span className="res-project-status">
                    {project.statusLabel}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="resume-experience-title"
          className="page-section"
        >
          <div className="page-wrap">
            <SectionHeading
              index="04"
              label="Experience"
              title={<span id="resume-experience-title">Experience</span>}
            />
            <ol className="res-grid">
              {resume.experience.map((entry) => (
                <li
                  key={`${entry.organization}-${entry.role}`}
                  className="res-entry"
                >
                  <h3>{entry.role}</h3>
                  <p className="res-sub">
                    {entry.organization} · {entry.location}
                  </p>
                  <p className="res-meta">
                    <time>{entry.period}</time>
                  </p>
                  <p className="res-detail">{entry.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section
          aria-labelledby="resume-credentials-title"
          className="page-section"
        >
          <div className="page-wrap">
            <SectionHeading
              index="05"
              label="Credentials"
              title={
                <span id="resume-credentials-title">
                  Selected credentials
                </span>
              }
            />
            <ol className="res-credentials">
              {resume.credentials.map((credential) => (
                <li key={credential.id} className="res-credential">
                  <div>
                    <h3>{credential.title}</h3>
                    <p className="res-sub">
                      {credential.issuer} ·{" "}
                      {credentialTypeMeta[credential.credentialType]}
                    </p>
                  </div>
                  <span className="res-credential-date">
                    {credential.issueDate ?? credential.period ?? ""}
                  </span>
                </li>
              ))}
            </ol>
            <p className="res-more">
              <Link href="/credentials" className="ph-link-strong">
                View all credentials <span aria-hidden="true">→</span>
              </Link>
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
