import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/section-heading";
import { featuredCredentials, credentials } from "@/content/credentials";
import {
  credentialDateLabel,
  credentialTypeMeta,
} from "@/lib/credentials";

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-8 lg:py-24">
        <SectionHeading
          index="05"
          label="Credentials"
          title={<span id="credentials-title">Credentials &amp; experience.</span>}
          lede="Selected courses, labs, and training with documented records. Full certificate previews live on the credentials page."
        />

        <div className="mt-10 border-t border-line lg:mt-14">
          <ol>
            {featuredCredentials.map((credential, index) => (
              <li key={credential.id} className="border-b border-line">
                <div className="grid gap-3 py-5 sm:grid-cols-[3rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-5">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[1.35rem] leading-tight tracking-[-0.015em]">
                      <Link
                        href="/credentials"
                        className="transition-colors duration-200 hover:text-accent"
                      >
                        {credential.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm text-muted">
                      {credential.issuer} · {credentialTypeMeta[credential.credentialType]}
                    </p>
                  </div>
                  <time className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:text-right">
                    {credentialDateLabel(credential)}
                  </time>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-[52ch] text-sm leading-[1.55] text-muted">
            {credentials.length} documented records across technical learning,
            professional development, and organizational experience.
          </p>
          <Link
            href="/credentials"
            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
          >
            View all credentials
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
