"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Credential } from "@/content/credential-types";
import {
  credentialCategoryMeta,
  credentialDateLabel,
  credentialTypeMeta,
} from "@/lib/credentials";

type LoadState = "idle" | "loading" | "loaded" | "error";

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
  const [loadState, setLoadState] = useState<LoadState>("idle");
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const current = index === null ? null : items[index];
  const open = current !== null && current.mediaStatus === "approved";

  const close = useCallback(() => {
    const trigger = triggerRef.current;
    onClose();
    window.setTimeout(() => trigger?.focus(), 50);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    queueMicrotask(() => setLoadState("loading"));
    triggerRef.current = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function focusFirst() {
      const node = panelRef.current;
      if (!node) return;
      const focusables = node.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );
      focusables[0]?.focus();
    }
    const focusTimer = window.setTimeout(focusFirst, 0);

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
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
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
    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [open, index, items.length, close, onNavigate]);

  if (!open || !current) return null;

  const hasPrev = items.length > 1;
  const expiry = current.expiryDate;

  return (
    <AnimatePresence>
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={`Certificate preview: ${current.title}`}
        className="fixed inset-0 z-[60] flex flex-col bg-ink/95 backdrop-blur-sm"
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={reduceMotion ? undefined : { opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0.7, 0.2, 1] }}
        onClick={(event) => {
          if (event.target === event.currentTarget) close();
        }}
      >
        <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-3 md:px-8">
          <p className="min-w-0">
            <span className="block truncate font-serif text-lg leading-tight text-paper">
              {current.title}
            </span>
            <span className="mt-1 block font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {current.issuer} · {credentialTypeMeta[current.credentialType]} ·{" "}
              {credentialCategoryMeta[current.category]}
            </span>
          </p>
          <button
            type="button"
            onClick={close}
            aria-label="Close certificate preview"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line text-paper transition-colors duration-200 hover:border-accent hover:text-accent"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex min-h-0 flex-1 items-center justify-center gap-2 px-3 py-4 md:px-6">
          {hasPrev ? (
            <button
              type="button"
              aria-label="Previous certificate"
              onClick={() =>
                onNavigate(((index! - 1) % items.length + items.length) % items.length)
              }
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <ChevronLeft className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}

          <figure className="relative flex max-h-full min-w-0 flex-1 items-center justify-center self-stretch">
            {loadState === "loading" ? (
              <div
                role="status"
                className="flex h-48 items-center justify-center font-mono text-[11px] uppercase tracking-[0.14em] text-muted"
              >
                Loading certificate…
              </div>
            ) : null}
            {loadState === "error" ? (
              <div
                role="alert"
                className="max-w-md border border-line bg-surface px-5 py-6 text-center"
              >
                <p className="font-serif text-xl">Preview unavailable</p>
                <p className="mt-2 text-sm leading-[1.6] text-muted">
                  The certificate image could not be loaded. Use the verification
                  link or try again.
                </p>
              </div>
            ) : (
              <div
                className={`relative max-h-full w-full max-w-5xl ${
                  loadState === "loading" ? "invisible absolute" : "block"
                }`}
              >
                <Image
                  src={current.previewImage ?? current.thumbnail ?? ""}
                  alt={`Certificate: ${current.title} issued by ${current.issuer}`}
                  width={1600}
                  height={1131}
                  sizes="(max-width: 768px) 92vw, (max-width: 1280px) 80vw, 1100px"
                  className="mx-auto max-h-[calc(100dvh-220px)] w-auto max-w-full object-contain"
                  priority
                  onLoad={() => setLoadState("loaded")}
                  onError={() => setLoadState("error")}
                />
              </div>
            )}
          </figure>

          {hasPrev ? (
            <button
              type="button"
              aria-label="Next certificate"
              onClick={() => onNavigate((index! + 1) % items.length)}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <ChevronRight className="h-5 w-5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <div className="border-t border-line px-5 py-3 md:px-8">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-x-6 gap-y-2">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
              {credentialDateLabel(current)}
              {expiry ? ` · Valid to ${expiry}` : ""}
              {current.redaction ? ` · ${current.redaction}` : ""}
            </p>
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted" aria-live="polite">
              {(index ?? 0) + 1} of {items.length}
            </p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
