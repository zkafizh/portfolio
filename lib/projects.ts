import type {
  ProjectCategory,
  ProjectStatus,
  ProjectVisibility,
} from "@/content/types";

export type StatusTone = "success" | "warning" | "muted" | "accent";

export const statusMeta: Record<
  ProjectStatus,
  { label: string; tone: StatusTone }
> = {
  released: { label: "Released", tone: "success" },
  active: { label: "Active", tone: "success" },
  "in-progress": { label: "In progress", tone: "warning" },
  academic: { label: "Academic", tone: "muted" },
  prototype: { label: "Prototype", tone: "warning" },
};

export const visibilityMeta: Record<ProjectVisibility, string> = {
  public: "Public",
  private: "Private build",
  local: "Local build",
};

export const categoryMeta: Record<ProjectCategory, string> = {
  game: "Game development",
  ai: "AI & automation",
  creative: "Creative coding",
  web: "Web development",
  mobile: "Mobile development",
  systems: "Systems",
  iot: "IoT",
  academic: "Academic",
};
