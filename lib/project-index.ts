import type { Project, ProjectCategory } from "@/content/types";
import { categoryMeta } from "@/lib/projects";

export type ProjectFilter = "all" | ProjectCategory;
export type ProjectSort = "featured" | "newest" | "name";

export const projectFilters: ReadonlyArray<{
  value: ProjectFilter;
  label: string;
}> = [
  { value: "all", label: "All" },
  { value: "web", label: "Web" },
  { value: "mobile", label: "Mobile" },
  { value: "ai", label: "AI & automation" },
  { value: "game", label: "Game" },
  { value: "creative", label: "Creative coding" },
  { value: "iot", label: "IoT" },
  { value: "academic", label: "Academic" },
];

export const projectSorts: ReadonlyArray<{
  value: ProjectSort;
  label: string;
}> = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "name", label: "Name A–Z" },
];

function searchText(project: Project): string {
  return [
    project.title,
    project.summary,
    project.role,
    project.attribution,
    project.year,
    ...project.stack,
    ...project.categories.map((category) => categoryMeta[category]),
  ]
    .join(" ")
    .toLocaleLowerCase("en");
}

export function filterProjects(
  projects: readonly Project[],
  query: string,
  filter: ProjectFilter,
): Project[] {
  const tokens = query
    .toLocaleLowerCase("en")
    .split(/\s+/)
    .filter(Boolean);

  return projects.filter((project) => {
    if (filter !== "all" && !project.categories.includes(filter)) {
      return false;
    }

    if (tokens.length === 0) return true;

    const haystack = searchText(project);
    return tokens.every((token) => haystack.includes(token));
  });
}

export function sortProjects(
  projects: Project[],
  sort: ProjectSort,
): Project[] {
  const sorted = [...projects];

  if (sort === "name") {
    return sorted.sort((a, b) => a.title.localeCompare(b.title, "en"));
  }

  if (sort === "newest") {
    return sorted.sort(
      (a, b) =>
        Number.parseInt(b.year, 10) - Number.parseInt(a.year, 10) ||
        a.order - b.order,
    );
  }

  return sorted.sort((a, b) => a.order - b.order);
}

export function filterAndSortProjects(
  projects: readonly Project[],
  query: string,
  filter: ProjectFilter,
  sort: ProjectSort,
): Project[] {
  return sortProjects(filterProjects(projects, query, filter), sort);
}
