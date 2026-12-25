import { cacheLife, cacheTag } from "next/cache";
import {
  getAdjacentProjects as getStaticAdjacentProjects,
  getProjects as getStaticProjects,
  projects as staticProjects,
  type Project,
  type ProjectVisual,
} from "@/data/projects";
import { getSeedPost, getSeedPosts, type BlogPost } from "@/data/blog";
import type { Locale } from "@/lib/i18n";
import { getSupabaseReadClient, isSupabaseAdminConfigured, isSupabaseReadConfigured } from "@/lib/supabase";

export type { BlogPost };

/** Raw row shape of `public.projects`. */
export type DbProjectRow = {
  id: string;
  slug: string;
  status: "draft" | "published";
  sort_order: number;
  is_sample: boolean;
  demo_brand: string | null;
  year: string;
  visual: ProjectVisual;
  live_url: string | null;
  cover: string;
  desktop_image: string | null;
  mobile_image: string | null;
  technologies: string[] | null;
  title_en: string;
  title_id: string | null;
  category_en: string;
  category_id: string | null;
  summary_en: string;
  summary_id: string | null;
  description_en: string | null;
  description_id: string | null;
  duration_en: string | null;
  duration_id: string | null;
  project_type_en: string | null;
  project_type_id: string | null;
  industry_en: string | null;
  industry_id: string | null;
  role_en: string | null;
  role_id: string | null;
  overview_en: string | null;
  overview_id: string | null;
  problem_en: string | null;
  problem_id: string | null;
  goals_en: string[] | null;
  goals_id: string[] | null;
  strategy_en: string | null;
  strategy_id: string | null;
  design_direction_en: string | null;
  design_direction_id: string | null;
  development_en: string | null;
  development_id: string | null;
  solution_en: string | null;
  solution_id: string | null;
  deliverables_en: string[] | null;
  deliverables_id: string[] | null;
  results_en: string | null;
  results_id: string | null;
  created_at: string;
  updated_at: string;
};

/** Raw row shape of `public.blog_posts`. */
export type DbPostRow = {
  id: string;
  slug: string;
  status: "draft" | "published";
  published_at: string | null;
  cover: string | null;
  tags: string[] | null;
  title_en: string;
  title_id: string | null;
  excerpt_en: string | null;
  excerpt_id: string | null;
  body_en: string | null;
  body_id: string | null;
  created_at: string;
  updated_at: string;
};

export type AdminProjectRow = DbProjectRow;
export type AdminPostRow = DbPostRow;

function pick(locale: Locale, en: string | null | undefined, id: string | null | undefined, fallback = ""): string {
  if (locale === "id") return (id && id.trim()) || (en ?? fallback);
  return (en && en.trim()) || (id ?? fallback);
}

function pickList(locale: Locale, en: string[] | null, id: string[] | null): string[] {
  if (locale === "id") return (id && id.length > 0 ? id : en) ?? [];
  return (en && en.length > 0 ? en : id) ?? [];
}

export function projectRowToProject(row: DbProjectRow, locale: Locale): Project {
  return {
    slug: row.slug,
    title: pick(locale, row.title_en, row.title_id, row.slug),
    category: pick(locale, row.category_en, row.category_id),
    isSample: row.is_sample,
    demoBrand: row.demo_brand,
    summary: pick(locale, row.summary_en, row.summary_id),
    description: pick(locale, row.description_en, row.description_id),
    technologies: row.technologies ?? [],
    duration: pick(locale, row.duration_en, row.duration_id),
    projectType: pick(locale, row.project_type_en, row.project_type_id),
    industry: pick(locale, row.industry_en, row.industry_id),
    year: row.year,
    role: pick(locale, row.role_en, row.role_id),
    liveUrl: row.live_url,
    cover: row.cover,
    visual: row.visual,
    overview: pick(locale, row.overview_en, row.overview_id),
    problem: pick(locale, row.problem_en, row.problem_id),
    goals: pickList(locale, row.goals_en, row.goals_id),
    strategy: pick(locale, row.strategy_en, row.strategy_id),
    designDirection: pick(locale, row.design_direction_en, row.design_direction_id),
    development: pick(locale, row.development_en, row.development_id),
    solution: pick(locale, row.solution_en, row.solution_id),
    deliverables: pickList(locale, row.deliverables_en, row.deliverables_id),
    results: locale === "id" ? row.results_id || row.results_en : row.results_en || row.results_id,
    desktopImage: row.desktop_image,
    mobileImage: row.mobile_image,
  };
}

export function postRowToPost(row: DbPostRow, locale: Locale): BlogPost {
  return {
    slug: row.slug,
    title: pick(locale, row.title_en, row.title_id, row.slug),
    excerpt: pick(locale, row.excerpt_en, row.excerpt_id),
    body: pick(locale, row.body_en, row.body_id),
    cover: row.cover,
    tags: row.tags ?? [],
    publishedAt: row.published_at,
  };
}

/** Cached read of published project rows. `null` means Supabase is not configured. */
async function loadPublishedProjectRows(): Promise<DbProjectRow[] | null> {
  "use cache";
  cacheTag("projects");
  cacheLife("minutes");

  if (!isSupabaseReadConfigured()) return null;
  const supabase = getSupabaseReadClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[content] Failed to load projects from Supabase:", error.message);
    return null;
  }
  return (data as DbProjectRow[]) ?? [];
}

/** Cached read of published blog rows. `null` means Supabase is not configured. */
async function loadPublishedPostRows(): Promise<DbPostRow[] | null> {
  "use cache";
  cacheTag("blog");
  cacheLife("minutes");

  if (!isSupabaseReadConfigured()) return null;
  const supabase = getSupabaseReadClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });

  if (error) {
    console.error("[content] Failed to load blog posts from Supabase:", error.message);
    return null;
  }
  return (data as DbPostRow[]) ?? [];
}

/** Published projects for the public site (DB when configured, static seed otherwise). */
export async function getPublicProjects(locale: Locale): Promise<Project[]> {
  const rows = await loadPublishedProjectRows();
  if (rows === null) return getStaticProjects(locale);
  return rows.map((row) => projectRowToProject(row, locale));
}

export async function getPublicProject(locale: Locale, slug: string): Promise<Project | null> {
  const all = await getPublicProjects(locale);
  return all.find((project) => project.slug === slug) ?? null;
}

export async function getPublicAdjacentProjects(
  locale: Locale,
  slug: string,
): Promise<{ previous: Project | null; next: Project | null }> {
  const rows = await loadPublishedProjectRows();
  if (rows === null) return getStaticAdjacentProjects(locale, slug);
  const list = rows.map((row) => projectRowToProject(row, locale));
  const index = list.findIndex((project) => project.slug === slug);
  if (index < 0) return { previous: null, next: null };
  return {
    previous: list[(index - 1 + list.length) % list.length],
    next: list[(index + 1) % list.length],
  };
}

/** Seed slugs used for static generation; new DB slugs render on demand. */
export function getSeedProjectSlugs(): string[] {
  return staticProjects.map((project) => project.slug);
}

/** Published blog posts (DB when configured, seed posts otherwise). */
export async function getPublicPosts(locale: Locale): Promise<BlogPost[]> {
  const rows = await loadPublishedPostRows();
  if (rows === null) return getSeedPosts(locale);
  return rows.map((row) => postRowToPost(row, locale));
}

export async function getPublicPost(locale: Locale, slug: string): Promise<BlogPost | null> {
  const rows = await loadPublishedPostRows();
  if (rows === null) return getSeedPost(locale, slug);
  const found = rows.find((row) => row.slug === slug);
  return found ? postRowToPost(found, locale) : null;
}

export function isContentDbAdminReady(): boolean {
  return isSupabaseAdminConfigured();
}
