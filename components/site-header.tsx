import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { profile } from "@/content/profile";
import { navigation } from "@/lib/navigation";

export function SiteHeader() {
  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <header className="sticky top-0 z-50 border-b border-line bg-ink">
        <div className="mx-auto flex h-[var(--header-height)] max-w-[1320px] items-center justify-between gap-6 px-5 md:px-8">
          <Link
            href="/"
            className="group flex min-h-11 items-center gap-3"
            aria-label={`AH, ${profile.shortName}, computing student — home`}
          >
            <span
              className="flex h-8 w-8 items-center justify-center bg-accent font-mono text-[11px] font-medium tracking-[0.02em] text-ink"
              aria-hidden="true"
            >
              AH
            </span>{" "}
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold tracking-[-0.01em] text-paper">
                {profile.shortName}
              </span>{" "}
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.12em] text-muted sm:block">
                Computing student
              </span>
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 lg:flex">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="relative py-2 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 after:absolute after:-bottom-0.5 after:left-0 after:h-px after:w-0 after:bg-accent after:transition-all after:duration-200 hover:text-paper hover:after:w-full focus-visible:text-paper focus-visible:after:w-full"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={profile.links.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-11 items-center gap-2 border border-line px-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted transition-colors duration-200 hover:border-accent hover:text-accent active:translate-y-px"
            >
              GitHub
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>

          <MobileMenu />
        </div>
      </header>
    </>
  );
}
