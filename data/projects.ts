export const categories = [
  "Business Website",
  "Landing Page",
  "E-Commerce",
  "Corporate Website",
  "Portfolio Website",
  "Custom Web Application",
] as const;

export type ProjectCategory = (typeof categories)[number];

export type ProjectVisual =
  | "business"
  | "landing"
  | "commerce"
  | "corporate"
  | "portfolio"
  | "application";

export type Project = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  technologies: string[];
  duration: string;
  projectType: string;
  industry: string;
  year: string;
  role: string;
  liveUrl: string | null;
  cover: string;
  visual: ProjectVisual;
  overview: string;
  problem: string;
  goals: string[];
  strategy: string;
  designDirection: string;
  development: string;
  solution: string;
  deliverables: string[];
  results: string | null;
  desktopImage: string | null;
  mobileImage: string | null;
  createdAt: string;
  updatedAt: string;
};

export function hasResults(project: Project): project is Project & { results: string } {
  return typeof project.results === "string" && project.results.trim().length > 0;
}

export function isLive(project: Project): project is Project & { liveUrl: string } {
  if (!project.liveUrl) return false;
  return project.liveUrl.startsWith("https://") || project.liveUrl.startsWith("http://");
}
