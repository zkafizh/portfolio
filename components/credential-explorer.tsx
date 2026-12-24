"use client";

import { Eye, Search, X } from "lucide-react";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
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
  {
    value: "technical-learning",
    label: credentialCategoryMeta["technical-learning"],
  },
  {
    value: "business-professional",
    label: credentialCategoryMeta["business-professional"],
  },
  {
    value: "organization-community",
    label: credentialCategoryMeta["organization-community"],
  },
];

export function CredentialExplorer({ items }: { items: readonly Credential[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CredentialCategory | "all">("all");
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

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
    searchRef.current?.focus();
  }

  return (
    <section
      aria-labelledby="credentials-explorer-title"
      className="page-section page-section-tight"
    >
      <div className="page-wrap">
        <h2 id="credentials-explorer-title" className="sr-only">
          Credential explorer
        </h2>

        <div className="toolbar">
          <div className="toolbar-grid toolbar-grid-search">
            <div className="field">
              <label htmlFor="credential-search" className="field-label">
                Search credentials
              </label>
              <div className="search-wrap">
                <Search className="search-icon" aria-hidden="true" />
                <input
                  ref={searchRef}
                  id="credential-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Title, issuer, or type"
                  autoComplete="off"
                  className="input search-input"
                />
                {query ? (
                  <button
                    type="button"
                    onClick={() => {
                      setQuery("");
                      searchRef.current?.focus();
                    }}
                    aria-label="Clear search"
                    className="search-clear"
                  >
                    <X aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            </div>

            <p
              role="status"
              aria-live="polite"
              aria-atomic="true"
              className="result-count toolbar-result"
            >
              {resultLabel}
            </p>
          </div>

          <div className="filter-row">
            <span id="credential-category-label" className="filter-label">
              Category
            </span>
            <div
              role="group"
              aria-labelledby="credential-category-label"
              className="filter-chips"
            >
              {categories.map((option) => {
                const active = category === option.value;
                return (
                  <button
                    key={option.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(option.value)}
                    className="chip"
                  >
                    {option.label}
                    <span className="chip-count">
                      {filterCounts.get(option.value) ?? 0}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {results.length > 0 ? (
          <ul className="cr-list">
            {results.map((credential, index) => {
              const duration = credentialDurationLabel(credential);
              const expiry = credentialExpiryLabel(credential);
              const canPreview =
                credential.mediaStatus === "approved" &&
                Boolean(credential.previewImage);

              return (
                <li key={credential.id} className="cr-item">
                  <article className="cr-row">
                    <div className="cr-thumb">
                      {credential.thumbnail &&
                      credential.mediaStatus === "approved" ? (
                        <Image
                          src={credential.thumbnail}
                          alt={`Certificate preview: ${credential.title}`}
                          fill
                          unoptimized={index === 0}
                          preload={index === 0}
                          loading={index === 0 ? "eager" : "lazy"}
                          fetchPriority={index === 0 ? "high" : "auto"}
                          sizes="(min-width: 768px) 230px, 360px"
                          className="object-cover object-top"
                        />
                      ) : (
                        <span className="cr-no-preview">
                          No approved preview
                        </span>
                      )}
                    </div>

                    <div className="cr-body">
                      <div className="cr-meta">
                        <time className="cr-date">
                          {credentialDateLabel(credential)}
                        </time>
                        <StatusBadge
                          label={credentialTypeMeta[credential.credentialType]}
                          tone={credential.featured ? "accent" : "muted"}
                        />
                        <span className="cr-cat">
                          {credentialCategoryMeta[credential.category]}
                        </span>
                      </div>

                      <h3 className="cr-title">{credential.title}</h3>
                      <p className="cr-issuer">{credential.issuer}</p>
                      <p className="cr-desc">{credential.description}</p>

                      {duration || expiry || credential.redaction ? (
                        <dl className="cr-facts">
                          {duration ? (
                            <div>
                              <dt>Duration</dt>
                              <dd>{duration}</dd>
                            </div>
                          ) : null}
                          {expiry ? (
                            <div>
                              <dt>Valid to</dt>
                              <dd>{expiry}</dd>
                            </div>
                          ) : null}
                          {credential.redaction ? (
                            <div>
                              <dt>Preview</dt>
                              <dd className="cr-redaction">
                                {credential.redaction}
                              </dd>
                            </div>
                          ) : null}
                        </dl>
                      ) : null}

                      <div className="cr-actions">
                        {canPreview ? (
                          <button
                            type="button"
                            onClick={() => setPreviewIndex(index)}
                            className="ph-btn ph-btn-secondary ph-btn-sm"
                          >
                            <Eye aria-hidden="true" />
                            Preview
                          </button>
                        ) : (
                          <span className="cr-pending">Preview pending</span>
                        )}
                        {credential.verificationUrl ? (
                          <a
                            href={credential.verificationUrl}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="ph-link-strong"
                          >
                            Verify credential{" "}
                            <span aria-hidden="true">↗</span>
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
          <div className="empty-state">
            <p className="empty-title">No credentials match.</p>
            <p className="empty-copy">
              Try a broader search, another category, or reset the explorer.
            </p>
            <button
              type="button"
              onClick={reset}
              className="ph-btn ph-btn-secondary ph-btn-sm"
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
