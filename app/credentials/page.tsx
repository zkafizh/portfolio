import type { Metadata } from "next";
import { CredentialExplorer } from "@/components/credential-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { credentials } from "@/content/credentials";

export const metadata: Metadata = {
  title: "Credentials",
  description:
    "Courses, labs, training, bootcamps, and organizational experience documented with verifiable records and sanitized certificate previews.",
  alternates: { canonical: "/credentials" },
  openGraph: {
    type: "website",
    title: "Credentials — Azka Hafizh",
    description:
      "Continuous learning across technology, entrepreneurship, and professional development.",
    url: "/credentials",
  },
};

export default function CredentialsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="credentials-title">
          <div className="mx-auto max-w-[1320px] px-5 pb-12 pt-16 md:px-8 lg:pb-16 lg:pt-24">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
              03 / Credentials
            </p>
            <h1
              id="credentials-title"
              className="mt-5 max-w-[16ch] font-serif text-[clamp(3.2rem,6.5vw,6.5rem)] leading-[0.95] tracking-[-0.03em] text-balance"
            >
              Always learning.
            </h1>
            <p className="mt-6 max-w-[64ch] text-[17px] leading-[1.65] text-muted">
              Continuous learning across technology, entrepreneurship, and
              professional development.
            </p>
            <p className="mt-4 max-w-[64ch] text-sm leading-[1.6] text-muted">
              {credentials.length} documented records. Handwritten signatures
              are redacted in public previews; verification links are shown only
              where the issuing organization documents them.
            </p>
          </div>
        </section>

        <CredentialExplorer items={credentials} />
      </main>
      <SiteFooter />
    </>
  );
}
