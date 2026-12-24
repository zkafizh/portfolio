"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Credential } from "@/content/credential-types";
import {
  credentialCategoryMeta,
  credentialDateLabel,
  credentialTypeMeta,
} from "@/lib/credentials";

type LoadState = "loading" | "loaded" | "error";

export function CertificatePreview({
  items,
  index,
  onClose,
  onNavigate,
}: {
  items: Credential[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const [loadRecord, setLoadRecord] = useState<{
    index: number;
    state: LoadState;
  } | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const current = index === null ? null : items[index];
  const open = current !== null && current.mediaStatus === "approved";
  const loadState: LoadState =
    loadRecord && loadRecord.index === index ? loadRecord.state : "loading";

  const close = useCallback(() => {
    const trigger = triggerRef.current;
    onClose();
    trigger?.focus();
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    triggerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const node = panelRef.current;
    if (node) {
      const focusables = node.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      focusables[0]?.focus();
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      const node = panelRef.current;
      if (!node) return;
      const focusables = Array.from(
        node.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);
      if (event.key === "Tab" && focusables.length > 0) {
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement as HTMLElement | null;
        if (!active || !node.contains(active)) {
          event.preventDefault();
          (event.shiftKey ? last : first).focus();
        } else if (event.shiftKey && active === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
      if (event.key === "ArrowRight") {
        onNavigate((index! + 1) % items.length);
      }
      if (event.key === "ArrowLeft") {
        onNavigate(((index! - 1) % items.length + items.length) % items.length);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, index, items.length, close, onNavigate]);

  if (!open || !current) return null;

  const hasPrev = items.length > 1;
  const expiry = current.expiryDate;

  return (
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-dialog-title"
      className="cert-overlay dialog-enter"
      onClick={(event) => {
        if (event.target === event.currentTarget) close();
      }}
    >
      <div className="cert-panel dialog-panel-enter">
        <div className="cert-header">
          <div className="cert-heading">
            <h2 id="certificate-dialog-title" className="cert-title">
              {current.title}
            </h2>
            <p className="cert-sub">
              {current.issuer} · {credentialTypeMeta[current.credentialType]} ·{" "}
              {credentialCategoryMeta[current.category]}
            </p>
          </div>
          <button
            type="button"
            onClick={close}
            aria-label="Close certificate preview"
            className="cert-btn"
          >
            <X aria-hidden="true" />
          </button>
        </div>

        <div className="cert-stage">
          {hasPrev ? (
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={() =>
                onNavigate(
                  ((index! - 1) % items.length + items.length) % items.length,
                )
              }
              className="cert-btn cert-nav is-desktop"
            >
              <ChevronLeft aria-hidden="true" />
            </button>
          ) : null}

          <figure className="cert-figure">
            {loadState === "loading" ? (
              <div role="status" className="cert-loading">
                Loading certificate…
              </div>
            ) : null}
            {loadState === "error" ? (
              <div role="alert" className="cert-error">
                <p className="cert-error-title">Preview unavailable</p>
                <p className="cert-error-copy">
                  The certificate image could not be loaded. Use the
                  verification link or try again.
                </p>
              </div>
            ) : (
              <div className="cert-image-wrap">
                <Image
                  src={current.previewImage ?? current.thumbnail ?? ""}
                  alt={`Certificate: ${current.title} issued by ${current.issuer}`}
                  width={1600}
                  height={1131}
                  sizes="(max-width: 768px) 90vw, (max-width: 1280px) 80vw, 1100px"
                  className={`cert-image${loadState === "loading" ? " is-loading" : ""}`}
                  preload
                  onLoad={() =>
                    setLoadRecord({ index: index!, state: "loaded" })
                  }
                  onError={() =>
                    setLoadRecord({ index: index!, state: "error" })
                  }
                />
              </div>
            )}
          </figure>

          {hasPrev ? (
            <button
              type="button"
              aria-label="Next certificate"
              onClick={() => onNavigate((index! + 1) % items.length)}
              className="cert-btn cert-nav is-desktop"
            >
              <ChevronRight aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="cert-footer">
          <div className="cert-footer-inner">
            <p className="cert-meta">
              {credentialDateLabel(current)}
              {expiry ? ` · Valid to ${expiry}` : ""}
              {current.redaction ? ` · ${current.redaction}` : ""}
            </p>
            <div className="cert-pager">
              {hasPrev ? (
                <button
                  type="button"
                  aria-label="Previous certificate"
                  onClick={() =>
                    onNavigate(
                      ((index! - 1) % items.length + items.length) % items.length,
                    )
                  }
                  className="cert-btn cert-nav is-mobile"
                >
                  <ChevronLeft aria-hidden="true" />
                </button>
              ) : null}
              <p className="cert-count" aria-live="polite">
                {(index ?? 0) + 1} of {items.length}
              </p>
              {hasPrev ? (
                <button
                  type="button"
                  aria-label="Next certificate"
                  onClick={() => onNavigate((index! + 1) % items.length)}
                  className="cert-btn cert-nav is-mobile"
                >
                  <ChevronRight aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
