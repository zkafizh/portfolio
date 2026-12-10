import { ArrowUpRight } from "lucide-react";
import { profile } from "@/content/profile";

const footerLinks: Array<{ label: string; href: string; internal?: boolean }> = [
  { label: "Resume", href: "/resume", internal: true },
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Instagram", href: profile.links.instagram },
];

export function SiteFooter() {
  return (
    <footer id="site-footer" className="border-t border-line">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-10 md:px-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
            {profile.name}
          </p>
          <p className="mt-3 max-w-[32ch] font-serif text-2xl leading-tight tracking-[-0.02em]">
            Software, systems, and the occasional moving image.
          </p>
        </div>

        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
            Elsewhere
          </p>
          <ul className="mt-4 flex flex-col gap-2">
            {footerLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.internal
                    ? {}
                    : { target: "_blank", rel: "noreferrer noopener" })}
                  className="inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors duration-200 hover:text-paper"
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-between gap-6 lg:col-span-3 lg:items-end">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
            Bekasi, Indonesia
            <br />
            UTC+7
          </p>
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted lg:text-right">
            © 2026 {profile.shortName}
            <br />
            Built with Next.js
          </p>
        </div>
      </div>
    </footer>
  );
}
