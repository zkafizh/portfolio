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
    <header className={`sec-head${className ? ` ${className}` : ""}`}>
      <p className="ph-folio sec-head-folio">
        <span>{index}</span>
        <span aria-hidden="true">/</span>
        <span className="sec-head-label">{label}</span>
      </p>
      <div>
        <h2 className="sec-title">{title}</h2>
        {lede ? <p className="sec-lede">{lede}</p> : null}
      </div>
    </header>
  );
}
