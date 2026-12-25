"use server";

import { revalidatePath, updateTag } from "next/cache";
import { redirect } from "next/navigation";

import {
  checkAdminPassword,
  checkLoginRateLimit,
  clearAdminSessionCookie,
  clearLoginAttempts,
  clientIp,
  isAdminAuthenticated,
  isAdminAuthConfigured,
  recordFailedLogin,
  setAdminSessionCookie,
} from "@/lib/admin/auth";
import { fieldErrorsFrom, normalizeSlug, parseInlineList, parseLineList, postFormSchema, projectFormSchema } from "@/lib/admin/schemas";
import { adminDbReady } from "@/lib/admin/data";
import { isUuid } from "@/lib/admin/data";
import { getSupabaseAdminClient } from "@/lib/supabase";
import type { AdminActionState } from "@/lib/admin/action-state";

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function nullable(value: string): string | null {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function nullableList(value: string): string[] | null {
  const list = parseLineList(value);
  return list.length > 0 ? list : null;
}

async function requireActionAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
}

function describeDbError(error: { code?: string; message?: string } | null): string {
  if (!error) return "The database did not respond. Please try again.";
  if (error.code === "23505") return "That slug is already used by another entry. Choose a different slug.";
  if (error.code === "42P01") return "The content tables are missing. Run supabase/migrations/0001_init.sql first.";
  if (error.code === "42501") return "Supabase rejected the request. Check SUPABASE_SERVICE_ROLE_KEY and RLS policies.";
  return error.message ?? "The database request failed. Please try again.";
}

function revalidateContent(paths: string[], tag: "projects" | "blog"): void {
  updateTag(tag);
  const unique = new Set(paths);
  for (const path of unique) {
    revalidatePath(path);
    /* English URLs at the root are rewritten to /en/* by proxy.ts, so the
       destination path must be revalidated as well. */
    if (path !== "/en" && !path.startsWith("/en/") && !path.startsWith("/id")) {
      revalidatePath(path === "/" ? "/en" : `/en${path}`);
    }
  }
  revalidatePath("/sitemap.xml");
}

function projectPublicPaths(slugs: string[]): string[] {
  const paths: string[] = [
    "/",
    "/en",
    "/id",
    "/work",
    "/en/work",
    "/id/work",
    "/case-studies",
    "/en/case-studies",
    "/id/case-studies",
    "/blog",
    "/en/blog",
    "/id/blog",
  ];
  for (const slug of slugs) {
    if (!slug) continue;
    paths.push(
      `/case-studies/${slug}`,
      `/en/case-studies/${slug}`,
      `/id/case-studies/${slug}`,
    );
  }
  /* Adjacent prev/next links and listings change for every project page. */
  revalidatePath("/[lang]/case-studies/[slug]", "page");
  revalidatePath("/[lang]/case-studies/[slug]", "layout");
  return paths;
}

function blogPublicPaths(slugs: string[]): string[] {
  const paths: string[] = ["/blog", "/en/blog", "/id/blog"];
  for (const slug of slugs) {
    if (!slug) continue;
    paths.push(`/blog/${slug}`, `/en/blog/${slug}`, `/id/blog/${slug}`);
  }
  revalidatePath("/[lang]/blog/[slug]", "page");
  return paths;
}

/* ------------------------------------------------------------------ */
/*  Auth                                                               */
/* ------------------------------------------------------------------ */

export async function loginAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  if (await isAdminAuthenticated()) redirect("/admin");

  if (!isAdminAuthConfigured()) {
    return {
      status: "error",
      message:
        "Admin login is not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET (16+ characters) in the environment.",
    };
  }

  const ip = await clientIp();
  const limit = checkLoginRateLimit(ip);
  if (!limit.ok) {
    return {
      status: "error",
      message: `Too many failed attempts. Try again in ${limit.retryAfter} seconds.`,
    };
  }

  const password = text(formData, "password");
  if (!password || !checkAdminPassword(password)) {
    recordFailedLogin(ip);
    return { status: "error", message: "Incorrect password. Try again." };
  }

  clearLoginAttempts(ip);
  await setAdminSessionCookie();
  redirect("/admin");
}

export async function logoutAction(): Promise<void> {
  await clearAdminSessionCookie();
  redirect("/admin/login");
}

/* ------------------------------------------------------------------ */
/*  Projects (shared by Work + Case Studies)                           */
/* ------------------------------------------------------------------ */

export async function saveProjectAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireActionAdmin();
  if (!adminDbReady()) {
    return {
      status: "error",
      message: "Supabase admin is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const raw = {
    id: text(formData, "id"),
    slug: normalizeSlug(text(formData, "slug")),
    status: text(formData, "status"),
    sort_order: text(formData, "sort_order") || "0",
    is_sample: formData.get("is_sample") === "on" || formData.get("is_sample") === "true",
    demo_brand: text(formData, "demo_brand"),
    year: text(formData, "year"),
    visual: text(formData, "visual"),
    live_url: text(formData, "live_url"),
    cover: text(formData, "cover"),
    desktop_image: text(formData, "desktop_image"),
    mobile_image: text(formData, "mobile_image"),
    technologies: text(formData, "technologies"),
    title_en: text(formData, "title_en"),
    title_id: text(formData, "title_id"),
    category_en: text(formData, "category_en"),
    category_id: text(formData, "category_id"),
    summary_en: text(formData, "summary_en"),
    summary_id: text(formData, "summary_id"),
    description_en: text(formData, "description_en"),
    description_id: text(formData, "description_id"),
    duration_en: text(formData, "duration_en"),
    duration_id: text(formData, "duration_id"),
    project_type_en: text(formData, "project_type_en"),
    project_type_id: text(formData, "project_type_id"),
    industry_en: text(formData, "industry_en"),
    industry_id: text(formData, "industry_id"),
    role_en: text(formData, "role_en"),
    role_id: text(formData, "role_id"),
    overview_en: text(formData, "overview_en"),
    overview_id: text(formData, "overview_id"),
    problem_en: text(formData, "problem_en"),
    problem_id: text(formData, "problem_id"),
    goals_en: text(formData, "goals_en"),
    goals_id: text(formData, "goals_id"),
    strategy_en: text(formData, "strategy_en"),
    strategy_id: text(formData, "strategy_id"),
    design_direction_en: text(formData, "design_direction_en"),
    design_direction_id: text(formData, "design_direction_id"),
    development_en: text(formData, "development_en"),
    development_id: text(formData, "development_id"),
    solution_en: text(formData, "solution_en"),
    solution_id: text(formData, "solution_id"),
    deliverables_en: text(formData, "deliverables_en"),
    deliverables_id: text(formData, "deliverables_id"),
    results_en: text(formData, "results_en"),
    results_id: text(formData, "results_id"),
  };

  const parsed = projectFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }
  const data = parsed.data;
  const id = data.id || "";
  const supabase = getSupabaseAdminClient();
  if (!supabase) {
    return { status: "error", message: "Supabase admin client is unavailable." };
  }

  let previousSlug = "";
  if (id) {
    const { data: existing } = await supabase.from("projects").select("slug").eq("id", id).maybeSingle();
    previousSlug = (existing as { slug?: string } | null)?.slug ?? "";
  }

  const payload = {
    slug: data.slug,
    status: data.status,
    sort_order: data.sort_order,
    is_sample: data.is_sample,
    demo_brand: nullable(data.demo_brand),
    year: data.year,
    visual: data.visual,
    live_url: nullable(data.live_url),
    cover: data.cover,
    desktop_image: nullable(data.desktop_image),
    mobile_image: nullable(data.mobile_image),
    technologies: parseInlineList(data.technologies),
    title_en: data.title_en,
    title_id: nullable(data.title_id),
    category_en: data.category_en,
    category_id: nullable(data.category_id),
    summary_en: data.summary_en,
    summary_id: nullable(data.summary_id),
    description_en: nullable(data.description_en),
    description_id: nullable(data.description_id),
    duration_en: nullable(data.duration_en),
    duration_id: nullable(data.duration_id),
    project_type_en: nullable(data.project_type_en),
    project_type_id: nullable(data.project_type_id),
    industry_en: nullable(data.industry_en),
    industry_id: nullable(data.industry_id),
    role_en: nullable(data.role_en),
    role_id: nullable(data.role_id),
    overview_en: nullable(data.overview_en),
    overview_id: nullable(data.overview_id),
    problem_en: nullable(data.problem_en),
    problem_id: nullable(data.problem_id),
    goals_en: nullableList(data.goals_en),
    goals_id: nullableList(data.goals_id),
    strategy_en: nullable(data.strategy_en),
    strategy_id: nullable(data.strategy_id),
    design_direction_en: nullable(data.design_direction_en),
    design_direction_id: nullable(data.design_direction_id),
    development_en: nullable(data.development_en),
    development_id: nullable(data.development_id),
    solution_en: nullable(data.solution_en),
    solution_id: nullable(data.solution_id),
    deliverables_en: nullableList(data.deliverables_en),
    deliverables_id: nullableList(data.deliverables_id),
    results_en: nullable(data.results_en),
    results_id: nullable(data.results_id),
  };

  if (id) {
    if (!isUuid(id)) return { status: "error", message: "Invalid project id." };
    const { error } = await supabase.from("projects").update(payload).eq("id", id);
    if (error) return { status: "error", message: describeDbError(error) };
  } else {
    const { error } = await supabase.from("projects").insert(payload);
    if (error) return { status: "error", message: describeDbError(error) };
  }

  revalidateContent(projectPublicPaths([data.slug, previousSlug]), "projects");
  redirect(`/admin/projects?saved=${encodeURIComponent(data.slug)}`);
}

export async function deleteProjectAction(formData: FormData): Promise<void> {
  await requireActionAdmin();
  const id = text(formData, "id");
  if (!adminDbReady() || !isUuid(id)) redirect("/admin/projects?error=invalid");
  const supabase = getSupabaseAdminClient();
  if (!supabase) redirect("/admin/projects?error=config");

  const { data: existing } = await supabase.from("projects").select("slug").eq("id", id).maybeSingle();
  const slug = (existing as { slug?: string } | null)?.slug ?? "";
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) redirect("/admin/projects?error=delete");

  revalidateContent(projectPublicPaths([slug]), "projects");
  redirect("/admin/projects?deleted=1");
}

/* ------------------------------------------------------------------ */
/*  Blog posts                                                         */
/* ------------------------------------------------------------------ */

function toIsoDate(value: string): string | null {
  if (!value) return null;
  return `${value}T00:00:00.000Z`;
}

export async function savePostAction(
  _previous: AdminActionState,
  formData: FormData,
): Promise<AdminActionState> {
  await requireActionAdmin();
  if (!adminDbReady()) {
    return {
      status: "error",
      message: "Supabase admin is not configured. Set NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY and SUPABASE_SERVICE_ROLE_KEY.",
    };
  }

  const raw = {
    id: text(formData, "id"),
    slug: normalizeSlug(text(formData, "slug")),
    status: text(formData, "status"),
    published_at: text(formData, "published_at"),
    cover: text(formData, "cover"),
    tags: text(formData, "tags"),
    title_en: text(formData, "title_en"),
    title_id: text(formData, "title_id"),
    excerpt_en: text(formData, "excerpt_en"),
    excerpt_id: text(formData, "excerpt_id"),
    body_en: text(formData, "body_en"),
    body_id: text(formData, "body_id"),
  };

  const parsed = postFormSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please check the highlighted fields.",
      fieldErrors: fieldErrorsFrom(parsed.error),
    };
  }
  const data = parsed.data;
  const id = data.id || "";
  const supabase = getSupabaseAdminClient();
  if (!supabase) return { status: "error", message: "Supabase admin client is unavailable." };

  let previousSlug = "";
  if (id) {
    const { data: existing } = await supabase.from("blog_posts").select("slug").eq("id", id).maybeSingle();
    previousSlug = (existing as { slug?: string } | null)?.slug ?? "";
  }

  const publishedAt =
    toIsoDate(data.published_at) ??
    (data.status === "published" ? new Date().toISOString() : null);

  const payload = {
    slug: data.slug,
    status: data.status,
    published_at: publishedAt,
    cover: nullable(data.cover),
    tags: parseInlineList(data.tags),
    title_en: data.title_en,
    title_id: nullable(data.title_id),
    excerpt_en: nullable(data.excerpt_en),
    excerpt_id: nullable(data.excerpt_id),
    body_en: data.body_en,
    body_id: nullable(data.body_id),
  };

  if (id) {
    if (!isUuid(id)) return { status: "error", message: "Invalid post id." };
    const { error } = await supabase.from("blog_posts").update(payload).eq("id", id);
    if (error) return { status: "error", message: describeDbError(error) };
  } else {
    const { error } = await supabase.from("blog_posts").insert(payload);
    if (error) return { status: "error", message: describeDbError(error) };
  }

  revalidateContent(blogPublicPaths([data.slug, previousSlug]), "blog");
  redirect(`/admin/blog?saved=${encodeURIComponent(data.slug)}`);
}

export async function deletePostAction(formData: FormData): Promise<void> {
  await requireActionAdmin();
  const id = text(formData, "id");
  if (!adminDbReady() || !isUuid(id)) redirect("/admin/blog?error=invalid");
  const supabase = getSupabaseAdminClient();
  if (!supabase) redirect("/admin/blog?error=config");

  const { data: existing } = await supabase.from("blog_posts").select("slug").eq("id", id).maybeSingle();
  const slug = (existing as { slug?: string } | null)?.slug ?? "";
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) redirect("/admin/blog?error=delete");

  revalidateContent(blogPublicPaths([slug]), "blog");
  redirect("/admin/blog?deleted=1");
}
