import { createClient, type SupabaseClient } from "@supabase/supabase-js";

export const MEDIA_BUCKET = "portfolio-media";

export function getSupabaseUrl(): string | null {
  const value = process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL;
  return value && value.trim() ? value.trim().replace(/\/+$/, "") : null;
}

export function getSupabaseAnonKey(): string | null {
  const value = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.SUPABASE_ANON_KEY;
  return value && value.trim() ? value.trim() : null;
}

export function getSupabaseServiceKey(): string | null {
  const value = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return value && value.trim() ? value.trim() : null;
}

/** True when public reads can reach Supabase. */
export function isSupabaseReadConfigured(): boolean {
  return Boolean(getSupabaseUrl() && (getSupabaseAnonKey() || getSupabaseServiceKey()));
}

/** True when admin writes and uploads can reach Supabase. */
export function isSupabaseAdminConfigured(): boolean {
  return Boolean(getSupabaseUrl() && getSupabaseServiceKey());
}

/** Server-side read client. Never import this into a Client Component. */
export function getSupabaseReadClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSupabaseAnonKey() ?? getSupabaseServiceKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

/** Service-role client used only by authenticated admin server code. */
export function getSupabaseAdminClient(): SupabaseClient | null {
  const url = getSupabaseUrl();
  const key = getSupabaseServiceKey();
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
