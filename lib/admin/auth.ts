import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { createHash, timingSafeEqual } from "crypto";

import { ADMIN_COOKIE, createSessionToken, hasSessionSecret, SESSION_TTL_SECONDS, verifySessionToken } from "@/lib/admin/session";

export { ADMIN_COOKIE };

export function isAdminAuthConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD) && hasSessionSecret();
}

const LOGIN_WINDOW_MS = 10 * 60 * 1000;
const LOGIN_MAX_ATTEMPTS = 5;
const loginAttempts = new Map<string, number[]>();

export async function isAdminAuthenticated(): Promise<boolean> {
  const store = await cookies();
  return verifySessionToken(store.get(ADMIN_COOKIE)?.value);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdminAuthenticated())) redirect("/admin/login");
}

export async function setAdminSessionCookie(): Promise<void> {
  const token = await createSessionToken();
  if (!token) throw new Error("Admin session secret is not configured.");
  const store = await cookies();
  store.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
}

export async function clearAdminSessionCookie(): Promise<void> {
  const store = await cookies();
  store.set(ADMIN_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });
}

/** Constant-time password check against ADMIN_PASSWORD. */
export function checkAdminPassword(input: string): boolean {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  const a = createHash("sha256").update(input, "utf8").digest();
  const b = createHash("sha256").update(expected, "utf8").digest();
  return timingSafeEqual(a, b);
}

export async function clientIp(): Promise<string> {
  const store = await headers();
  const forwarded = store.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return store.get("x-real-ip")?.trim() || "local";
}

export function checkLoginRateLimit(key: string): { ok: true } | { ok: false; retryAfter: number } {
  const now = Date.now();
  const recent = (loginAttempts.get(key) ?? []).filter((time) => now - time < LOGIN_WINDOW_MS);
  if (recent.length >= LOGIN_MAX_ATTEMPTS) {
    loginAttempts.set(key, recent);
    return {
      ok: false,
      retryAfter: Math.max(1, Math.ceil((LOGIN_WINDOW_MS - (now - recent[0])) / 1000)),
    };
  }
  return { ok: true };
}

export function recordFailedLogin(key: string): void {
  const now = Date.now();
  const recent = (loginAttempts.get(key) ?? []).filter((time) => now - time < LOGIN_WINDOW_MS);
  recent.push(now);
  loginAttempts.set(key, recent);
}

export function clearLoginAttempts(key: string): void {
  loginAttempts.delete(key);
}
