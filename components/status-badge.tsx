import type { StatusTone } from "@/lib/projects";

export function StatusBadge({
  label,
  tone = "muted",
}: {
  label: string;
  tone?: StatusTone;
}) {
  return (
    <span className={`ph-badge ph-badge--${tone}`}>
      <i aria-hidden="true" />
      {label}
    </span>
  );
}
