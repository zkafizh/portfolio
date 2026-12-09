"use client";

import { ArrowUpRight, Eye, Search, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { CertificatePreview } from "@/components/certificate-preview";
import { StatusBadge } from "@/components/status-badge";
import type {
  Credential,
  CredentialCategory,
} from "@/content/credential-types";
import {
  credentialCategoryMeta,
  credentialDateLabel,
  credentialDurationLabel,
  credentialExpiryLabel,
  credentialTypeMeta,
  filterCredentials,
  sortCredentialsNewest,
} from "@/lib/credentials";

const categories: Array<{
  value: CredentialCategory | "all";
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "technical-learning", label: credentialCategoryMeta["technical-learning"] },
  { value: "business-professional", label: credentialCategoryMeta["business-professional"] },
  { value: "organization-community", label: credentialCategoryMeta["organization-community"] },
];

export function CredentialExplorer({ items }: { items: readonly Credential[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CredentialCategory | "all">("all");
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);

  const results = useMemo(
    () => sortCredentialsNewest(filterCredentials(items, query, category)),
    [items, query, category],
  );

  const filterCounts = useMemo(() => {
    const counts = new Map<CredentialCategory | "all", number>();
    counts.set("all", items.length);
    for (const item of items) {
      counts.set(item.category, (counts.get(item.category) ?? 0) + 1);
    }
    return counts;
  }, [items]);

  const resultLabel = `${results.length} of ${items.length} credential${
    items.length === 1 ? "" : "s"
  }`;

  function reset() {
    setQuery("");
    setCategory("all");
  }

  return (
    <section aria-labelledby="credentials-explorer-title" className="border-t border-line">
      <div className="mx-auto max-w-[1320px] px-5 pb-20 pt-8 md:px-8 lg:pb-28">
        <h2 id="credentials-explorer-title" className="sr-only">
          Credential explorer
        </h2>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div>
            <label
              htmlFor="credential-search"
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
            >
              Search
            </label>
            <div className="relative mt-2">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="credential-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Title, issuer, or type"
                autoComplete="off"
                className="min-h-12 w-full border border-line bg-surface pl-11 pr-12 text-[15px] text-paper placeholder:text-muted/80 focus-visible:border-accent"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-1 top-1 inline-flex h-10 w-10 items-center justify-center text-muted transition-colors duration-200 hover:text-paper"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="flex min-h-12 items-end border-b border-line pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted"
          >
            {resultLabel}
          </p>
        </div>

        <div
          role="group"
          aria-label="Filter credentials by category"
          className="mt-6 flex flex-wrap gap-2"
        >
          {categories.map((option) => {
            const active = category === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={active}
                onClick={() => setCategory(option.value)}
                className={`inline-flex min-h-11 items-center gap-2 border px-3 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors duration-200 ${
                  active
                    ? "border-accent bg-accent-soft text-accent"
                    : "border-line text-muted hover:border-line-strong hover:text-paper"
                }`}
              >
                {option.label}
                <span aria-hidden="true" className="text-muted">
                  {filterCounts.get(option.value) ?? 0}
                </span>
              </button>
            );
          })}
        </div>

        {results.length > 0 ? (
          <ul className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {results.map((credential, index) => {
              const duration = credentialDurationLabel(credential);
              const expiry = credentialExpiryLabel(credential);
              const canPreview =
                credential.mediaStatus === "approved" && credential.previewImage;
              return (
                <li key={credential.id} className="group bg-ink">
                  <article className="flex h-full flex-col">
                    <div className="relative overflow-hidden border-b border-line bg-surface" style={{ aspectRatio: "4 / 3" }}>
                      {credential.thumbnail && credential.mediaStatus === "approved" ? (
                        <Image
                          src={credential.thumbnail}
                          alt={`Certificate preview: ${credential.title}`}
                          fill
                          loading="lazy"
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center p-6 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                          No approved preview
                        </div>
                      )}
                      <span className="absolute left-3 top-3 bg-ink/80 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-paper">
                        {credentialCategoryMeta[credential.category]}
                      </span>
                    </div>

                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                          {credentialDateLabel(credential)}
                        </span>
                        <StatusBadge
                          label={credentialTypeMeta[credential.credentialType]}
                          tone={credential.featured ? "accent" : "muted"}
                        />
                      </div>

                      <h3 className="mt-3 font-serif text-[1.55rem] leading-[1.08] tracking-[-0.015em]">
                        {credential.title}
                      </h3>
                      <p className="mt-2 text-sm leading-[1.55] text-muted">
                        {credential.issuer}
                      </p>
                      <p className="mt-3 line-clamp-3 text-sm leading-[1.6] text-muted">
                        {credential.description}
                      </p>

                      <dl className="mt-4 space-y-1 border-t border-line pt-3 font-mono text-[11px] uppercase tracking-[0.1em] text-muted">
                        {duration ? <div className="flex justify-between gap-4"><dt>Duration</dt><dd className="text-paper normal-case tracking-normal">{duration}</dd></div> : null}
                        {expiry ? <div className="flex justify-between gap-4"><dt>Valid to</dt><dd className="text-paper">{expiry}</dd></div> : null}
                        {credential.redaction ? <div className="flex justify-between gap-4"><dt>Preview</dt><dd className="text-right normal-case tracking-normal text-muted">{credential.redaction}</dd></div> : null}
                      </dl>

                      <div className="mt-5 flex flex-wrap gap-2 pt-1 mt-auto">
                        {canPreview ? (
                          <button
                            type="button"
                            onClick={() => setPreviewIndex(index)}
                            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            Preview
                          </button>
                        ) : (
                          <span className="inline-flex min-h-11 items-center border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
                            Preview pending
                          </span>
                        )}
                        {credential.verificationUrl ? (
                          <a
                            href={credential.verificationUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="inline-flex min-h-11 items-center gap-2 border border-line px-3 py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
                          >
                            Verify
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="mt-10 max-w-[52ch] border-y border-line py-12">
            <p className="font-serif text-[2rem] leading-tight tracking-[-0.02em]">
              No credentials match.
            </p>
            <p className="mt-3 text-[16px] leading-[1.65] text-muted">
              Try a broader search, another category, or reset the explorer.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-11 items-center border border-line px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Reset search and filters
            </button>
          </div>
        )}
      </div>

      <CertificatePreview
        items={results}
        index={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onNavigate={setPreviewIndex}
      />
    </section>
  );
}
