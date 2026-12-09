import { ArrowUpRight, Mail } from "lucide-react";
import { CopyEmail } from "@/components/copy-email";
import { SectionHeading } from "@/components/section-heading";
import { profile } from "@/content/profile";

const links = [
  { label: "GitHub", href: profile.links.github },
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "Instagram", href: profile.links.instagram },
];

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-20 md:px-8 lg:py-28">
        <SectionHeading
          index="05"
          label="Contact"
          title={<span id="contact-title">Start with a real problem.</span>}
          lede="I am open to internships and freelance work across software, AI tooling, games, and creative technology."
        />

        <div className="mt-14 grid gap-10 border-t border-line pt-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex max-w-full items-start gap-3 font-serif text-[clamp(1.6rem,3.6vw,3rem)] leading-[1.05] tracking-[-0.02em] text-paper transition-colors duration-200 hover:text-accent"
            >
              <Mail
                className="mt-[0.18em] h-5 w-5 shrink-0 text-accent"
                aria-hidden="true"
              />
              <span className="break-all">{profile.email}</span>
            </a>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <CopyEmail email={profile.email} />
              <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                Email is the best way to reach me
              </p>
            </div>
          </div>

          <div className="lg:col-span-4 lg:col-start-9">
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              Elsewhere
            </p>
            <ul className="mt-4 border-t border-line">
              {links.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex min-h-12 items-center justify-between gap-4 border-b border-line py-3 text-sm text-muted transition-colors duration-200 hover:text-paper"
                  >
                    {link.label}
                    <ArrowUpRight
                      className="h-4 w-4 text-line-strong"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-5 font-mono text-[11px] uppercase leading-[1.7] tracking-[0.12em] text-muted">
              {profile.location}
              <br />
              UTC+7
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
