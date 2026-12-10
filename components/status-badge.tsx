import type { StatusTone } from "@/lib/projects";

const toneClass: Record<StatusTone, string> = {
  success: "text-success",
  warning: "text-warning",
  muted: "text-muted",
  accent: "text-accent",
};

export function StatusBadge({
  label,
  tone = "muted",
}: {
  label: string;
  tone?: StatusTone;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2 whitespace-nowrap font-mono text-[11px] uppercase tracking-[0.14em] ${toneClass[tone]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {label}
    </span>
  );
}
