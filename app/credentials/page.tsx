import type { Metadata } from "next";
import { CredentialExplorer } from "@/components/credential-explorer";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { credentials } from "@/content/credentials";
import { defaultOgImage } from "@/lib/seo";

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
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary",
    title: "Credentials — Azka Hafizh",
    description:
      "Continuous learning across technology, entrepreneurship, and professional development.",
    images: [defaultOgImage.url],
  },
};

export default function CredentialsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <section aria-labelledby="credentials-title" className="page-hero">
          <div className="page-wrap">
            <p className="ph-folio">
              03 <span aria-hidden="true">/</span> Credentials
            </p>
            <h1 id="credentials-title" className="page-title">
              Always learning, <em>with records attached.</em>
            </h1>
            <p className="page-lede">
              Continuous learning across technology, entrepreneurship, and
              professional development.
            </p>
            <p className="page-sub">
              {credentials.length} documented records. Handwritten signatures
              are redacted in public previews; verification links are shown
              only where the issuing organization documents them.
            </p>
          </div>
        </section>

        <CredentialExplorer items={credentials} />
      </main>
      <SiteFooter />
    </>
  );
}
