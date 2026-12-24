"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeSelector } from "@/components/theme-selector";
import { profile } from "@/content/profile";
import { useMenuDialog } from "@/lib/use-menu-dialog";

const primaryLinks = [
  { href: "/#work", label: "Work", match: "/" },
  { href: "/projects", label: "Projects", match: "/projects" },
  { href: "/github", label: "GitHub", match: "/github" },
  { href: "/credentials", label: "Credentials", match: "/credentials" },
  { href: "/#about", label: "About", match: null },
  { href: "/#contact", label: "Contact", match: null },
] as const;

const menuLinks = [
  { href: "/#work", label: "Selected work", note: "Nine builds with evidence" },
  {
    href: "/projects",
    label: "Projects",
    note: "The full case-study archive",
  },
  { href: "/github", label: "GitHub", note: "Repositories and freshness" },
  {
    href: "/credentials",
    label: "Credentials",
    note: "Twelve documented records",
  },
  { href: "/#about", label: "About", note: "Practice, education, experience" },
  {
    href: "/#currently",
    label: "Currently",
    note: "Active builds and next steps",
  },
  {
    href: "/#systems",
    label: "Systems",
    note: "The workspace behind the work",
  },
  { href: "/#contact", label: "Contact", note: "Email and elsewhere" },
  { href: "/resume", label: "Resume", note: "Web resume and public CV" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const { panelRef, triggerRef } = useMenuDialog(open, () => setOpen(false));

  function isActive(match: string | null) {
    if (!match) return false;
    if (match === "/") return pathname === "/";
    return pathname === match || pathname.startsWith(`${match}/`);
  }

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="ph-top">
        <div className="ph-top-inner">
          <Link href="/" className="ph-brand" prefetch={false}>
            <span className="ph-brand-mark" aria-hidden="true">
              AH
            </span>
            <span className="ph-brand-text">
              <span className="ph-brand-name">{profile.shortName}</span>
              <span className="ph-brand-role">Software builder</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="ph-nav">
            {primaryLinks.map((item) => {
              const active = isActive(item.match);
              return item.href.startsWith("/#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className="ph-nav-link"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className="ph-nav-link"
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="ph-tools">
            <ThemeSelector variant="compact" className="ph-header-theme" />
            <Link href="/resume" className="ph-resume" prefetch={false}>
              Resume
            </Link>
            <button
              ref={triggerRef}
              type="button"
              className="ph-menu-btn"
              aria-expanded={open}
              aria-controls="site-menu"
              onClick={() => setOpen(true)}
            >
              <span>Menu</span>
              <span className="ph-menu-glyph" aria-hidden="true">
                <span />
                <span />
              </span>
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div
          id="site-menu"
          ref={panelRef}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="ph-sheet"
        >
          <div className="ph-sheet-top">
            <p className="ph-kicker">Azka Hafizh · Portfolio menu</p>
            <button
              type="button"
              className="ph-sheet-close"
              onClick={() => setOpen(false)}
            >
              Close
            </button>
          </div>

          <nav aria-label="Menu" className="ph-sheet-nav">
            {menuLinks.map((item, index) =>
              item.href.startsWith("/#") ? (
                <a
                  key={item.href}
                  href={item.href}
                  className="ph-sheet-link"
                  onClick={() => setOpen(false)}
                >
                  <span className="ph-sheet-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ph-sheet-label">{item.label}</span>
                  <span className="ph-sheet-note">{item.note}</span>
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  onClick={() => setOpen(false)}
                  aria-current={
                    pathname === item.href ||
                    pathname.startsWith(`${item.href}/`)
                      ? "page"
                      : undefined
                  }
                  className="ph-sheet-link"
                >
                  <span className="ph-sheet-num">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="ph-sheet-label">{item.label}</span>
                  <span className="ph-sheet-note">{item.note}</span>
                </Link>
              ),
            )}
          </nav>

          <div className="ph-sheet-foot">
            <div>
              <p className="ph-kicker">Appearance</p>
              <ThemeSelector variant="full" className="ph-sheet-theme" />
            </div>
            <div className="ph-sheet-contact">
              <p>{profile.availability}</p>
              <p>{profile.location} · UTC+7</p>
              <p>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
