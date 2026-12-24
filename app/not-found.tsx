import Link from "next/link";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const helpfulLinks = [
  { href: "/projects", label: "Projects" },
  { href: "/github", label: "GitHub" },
  { href: "/credentials", label: "Credentials" },
  { href: "/resume", label: "Resume" },
];

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <div className="page-wrap nf-wrap">
          <p className="ph-folio">
            404 <span aria-hidden="true">/</span> Not found
          </p>
          <h1 className="nf-title">
            This page <em>isn&apos;t here.</em>
          </h1>
          <p className="page-lede">
            The address may be mistyped, or the page may have moved. Return to
            the home page, or use one of the links below.
          </p>
          <div className="nf-actions">
            <Link href="/" className="ph-btn ph-btn-primary">
              Back to home
            </Link>
          </div>
          <nav aria-label="Useful pages" className="nf-links">
            <p className="ph-label">Useful pages</p>
            <ul>
              {helpfulLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="ph-link-quiet">
                    {link.label} <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
