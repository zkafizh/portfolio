import type { ReactNode } from "react";

export function SectionHeading({
  index,
  label,
  title,
  lede,
  className = "",
}: {
  index: string;
  label: string;
  title: ReactNode;
  lede?: string;
  className?: string;
}) {
  return (
    <header className={`grid gap-6 lg:grid-cols-12 lg:gap-8 ${className}`}>
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent lg:col-span-3">
        {index} / {label}
      </p>
      <div className="lg:col-span-9">
        <h2 className="max-w-[18ch] font-serif text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[0.98] tracking-[-0.025em] text-balance">
          {title}
        </h2>
        {lede ? (
          <p className="mt-5 max-w-[62ch] text-[17px] leading-[1.65] text-muted">
            {lede}
          </p>
        ) : null}
      </div>
    </header>
  );
}
