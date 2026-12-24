export type ProjectStatus =
  | "released"
  | "active"
  | "in-progress"
  | "academic"
  | "prototype";

export type ProjectVisibility = "public" | "private" | "local";

export type ProjectCategory =
  | "game"
  | "ai"
  | "creative"
  | "web"
  | "mobile"
  | "systems"
  | "iot"
  | "academic";

export type ProjectLinkKind = "repository" | "demo" | "video";

export interface ProjectLink {
  label: string;
  href: string;
  kind: ProjectLinkKind;
}

export type ProjectImageMedia = {
  kind?: "image";
  src: string;
  alt: string;
  width: number;
  height: number;
  aspect: string;
  objectPosition?: string;
  caption?: string;
};

export type ProjectVideoMedia = {
  kind: "video";
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  aspect: string;
  caption?: string;
};

export type ProjectMedia = ProjectImageMedia | ProjectVideoMedia;
export interface CaseStudySection {
  title: string;
  body: string[];
}

export interface CaseStudyFlow {
  summary: string;
  steps: string[];
  notes?: string[];
}

export interface CaseStudyChallenge {
  title: string;
  problem: string;
  resolution: string;
}

export interface CaseStudyTest {
  label: string;
  result: string;
}

export interface ProjectCaseStudy {
  lede: string;
  objectives: string[];
  features: string[];
  architecture: CaseStudyFlow;
  challenges: CaseStudyChallenge[];
  testing: CaseStudyTest[];
  limitations: string[];
  gallery?: ProjectMedia[];
  metrics?: Array<{ value: string; label: string }>;
  sections?: CaseStudySection[];
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  year: string;
  status: ProjectStatus;
  visibility: ProjectVisibility;
  role: string;
  attribution: string;
  categories: ProjectCategory[];
  stack: string[];
  media?: ProjectMedia;
  links: ProjectLink[];
  evidence: string[];
  note?: string;
  featured: boolean;
  order: number;
}

export interface SkillGroup {
  label: string;
  items: string[];
}

export interface EducationEntry {
  institution: string;
  program: string;
  period: string;
  location: string;
  detail?: string;
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  period: string;
  location: string;
  detail: string;
}

export interface CurrentlyBuildingEntry {
  project: string;
  status: string;
  tone: "success" | "warning" | "muted" | "accent";
  detail: string;
  next: string;
  lastTouched: string;
}

export interface GitHubRepository {
  name: string;
  description: string;
  language: string;
  stars: number;
  forks: number;
  updatedAt: string;
  pushedAt: string;
  url: string;
  homepage: string | null;
  topics: string[];
  isFork: boolean;
  isArchived: boolean;
  license: string | null;
}
