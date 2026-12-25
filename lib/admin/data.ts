import type { AdminPostRow, AdminProjectRow } from "@/lib/content";
import { getSupabaseAdminClient, isSupabaseAdminConfigured } from "@/lib/supabase";

export type AdminListResult<T> =
  | { ok: true; rows: T[] }
  | { ok: false; rows: null; reason: "not_configured" | "error"; message?: string };

export function adminDbReady(): boolean {
  return isSupabaseAdminConfigured();
}

export async function listAdminProjects(): Promise<AdminListResult<AdminProjectRow>> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return { ok: false, rows: null, reason: "not_configured" };
  const { data, error } = await supabase
    .from("projects")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });
  if (error) {
    return { ok: false, rows: null, reason: "error", message: error.message };
  }
  return { ok: true, rows: (data as AdminProjectRow[]) ?? [] };
}

export async function getAdminProject(id: string): Promise<AdminProjectRow | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isUuid(id)) return null;
  const { data, error } = await supabase.from("projects").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin] Failed to load project:", error.message);
    return null;
  }
  return (data as AdminProjectRow | null) ?? null;
}

export async function listAdminPosts(): Promise<AdminListResult<AdminPostRow>> {
  const supabase = getSupabaseAdminClient();
  if (!supabase) return { ok: false, rows: null, reason: "not_configured" };
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .order("published_at", { ascending: false, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (error) {
    return { ok: false, rows: null, reason: "error", message: error.message };
  }
  return { ok: true, rows: (data as AdminPostRow[]) ?? [] };
}

export async function getAdminPost(id: string): Promise<AdminPostRow | null> {
  const supabase = getSupabaseAdminClient();
  if (!supabase || !isUuid(id)) return null;
  const { data, error } = await supabase.from("blog_posts").select("*").eq("id", id).maybeSingle();
  if (error) {
    console.error("[admin] Failed to load post:", error.message);
    return null;
  }
  return (data as AdminPostRow | null) ?? null;
}

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}
