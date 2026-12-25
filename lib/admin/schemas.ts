import { z } from "zod";

export const PROJECT_VISUALS = [
  "business",
  "landing",
  "commerce",
  "corporate",
  "portfolio",
  "application",
] as const;

const slugSchema = z
  .string()
  .trim()
  .min(1, "Slug is required.")
  .max(90, "Slug is too long.")
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers and single hyphens.");

/**
 * Media fields feed next/image, which only optimizes local `/paths` and the
 * configured Supabase origin. Keeping the validator in sync prevents saving a
 * URL that would fail at render time.
 */
function isAllowedMediaUrl(value: string): boolean {
  if (value.startsWith("/")) return !value.startsWith("//");
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    if (url.hostname.endsWith(".supabase.co")) return true;
    const configured = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
    if (!configured) return false;
    return url.origin === new URL(configured).origin;
  } catch {
    return false;
  }
}

const mediaUrlSchema = z
  .string()
  .trim()
  .max(600, "URL is too long.")
  .refine(
    (value) => value === "" || isAllowedMediaUrl(value),
    "Use an uploaded file or a local /path such as /images/projects/business.jpg.",
  );

const liveUrlSchema = z
  .string()
  .trim()
  .max(600, "URL is too long.")
  .refine(
    (value) => value === "" || /^https?:\/\//i.test(value),
    "Live URL must start with http:// or https://.",
  );

export const projectFormSchema = z.object({
  id: z.string().trim().uuid().optional().or(z.literal("")),
  slug: slugSchema,
  status: z.enum(["draft", "published"]),
  sort_order: z.coerce.number().int().min(0).max(9999),
  is_sample: z.boolean(),
  demo_brand: z.string().trim().max(120),
  year: z.string().trim().min(1, "Year is required.").max(20),
  visual: z.enum(PROJECT_VISUALS),
  live_url: liveUrlSchema,
  cover: mediaUrlSchema.refine((value) => value.length > 0, "Cover image is required."),
  desktop_image: mediaUrlSchema,
  mobile_image: mediaUrlSchema,
  technologies: z.string().max(2000),

  title_en: z.string().trim().min(1, "English title is required.").max(160),
  title_id: z.string().trim().max(160),
  category_en: z.string().trim().min(1, "English category is required.").max(100),
  category_id: z.string().trim().max(100),
  summary_en: z.string().trim().min(1, "English summary is required.").max(600),
  summary_id: z.string().trim().max(600),
  description_en: z.string().trim().max(6000),
  description_id: z.string().trim().max(6000),
  duration_en: z.string().trim().max(120),
  duration_id: z.string().trim().max(120),
  project_type_en: z.string().trim().max(120),
  project_type_id: z.string().trim().max(120),
  industry_en: z.string().trim().max(120),
  industry_id: z.string().trim().max(120),
  role_en: z.string().trim().max(160),
  role_id: z.string().trim().max(160),
  overview_en: z.string().trim().max(12000),
  overview_id: z.string().trim().max(12000),
  problem_en: z.string().trim().max(12000),
  problem_id: z.string().trim().max(12000),
  goals_en: z.string().max(8000),
  goals_id: z.string().max(8000),
  strategy_en: z.string().trim().max(12000),
  strategy_id: z.string().trim().max(12000),
  design_direction_en: z.string().trim().max(12000),
  design_direction_id: z.string().trim().max(12000),
  development_en: z.string().trim().max(12000),
  development_id: z.string().trim().max(12000),
  solution_en: z.string().trim().max(12000),
  solution_id: z.string().trim().max(12000),
  deliverables_en: z.string().max(8000),
  deliverables_id: z.string().max(8000),
  results_en: z.string().trim().max(6000),
  results_id: z.string().trim().max(6000),
});

export type ProjectFormInput = z.infer<typeof projectFormSchema>;

export const postFormSchema = z.object({
  id: z.string().trim().uuid().optional().or(z.literal("")),
  slug: slugSchema,
  status: z.enum(["draft", "published"]),
  published_at: z
    .string()
    .trim()
    .regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Use a YYYY-MM-DD date."),
  cover: mediaUrlSchema,
  tags: z.string().max(1000),
  title_en: z.string().trim().min(1, "English title is required.").max(200),
  title_id: z.string().trim().max(200),
  excerpt_en: z.string().trim().max(1000),
  excerpt_id: z.string().trim().max(1000),
  body_en: z.string().trim().min(1, "English body is required.").max(60000),
  body_id: z.string().trim().max(60000),
});

export type PostFormInput = z.infer<typeof postFormSchema>;

/** Splits comma- or newline-separated tags/technologies into a clean list. */
export function parseInlineList(value: string): string[] {
  return Array.from(
    new Set(
      value
        .split(/[,\n]/)
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );
}

/** Splits a textarea (one item per line) into a clean list. */
export function parseLineList(value: string): string[] {
  return value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);
}

export function formatLineList(items: string[] | null | undefined): string {
  return (items ?? []).join("\n");
}

export function formatInlineList(items: string[] | null | undefined): string {
  return (items ?? []).join(", ");
}

export function normalizeSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

export function fieldErrorsFrom(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
