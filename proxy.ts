import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin/session";

/** Same reserved slug used by `generateStaticParams` for empty collections. */
const PLACEHOLDER_SLUG = "__placeholder__";

/**
 * Locale routing:
 * - `/id` and `/id/...` are served by the `[lang]` route tree as-is.
 * - `/en` and `/en/...` redirect to the canonical English URL at the root.
 * - Every other page path is rewritten internally to `/en/...`, so English
 *   remains the default at `/` with no URL prefix.
 *
 * API routes, Next internals, static files, images and the future `/admin`
 * area are excluded through the matcher below.
 */

const DETAIL_ROUTE = /^(?:\/id)?\/(blog|case-studies)\/([^/]+)\/?$/;

/**
 * Checks that a detail slug is published before the page streams. With Cache
 * Components a `notFound()` thrown after the shell is sent keeps HTTP 200, so
 * missing or draft slugs are routed to the static localized 404 instead.
 * Returns `null` when the check cannot run (unconfigured or unreachable DB).
 */
async function detailSlugState(pathname: string): Promise<boolean | null> {
  const match = DETAIL_ROUTE.exec(pathname);
  if (!match) return null;

  const [, section, rawSlug] = match;
  let slug: string;
  try {
    slug = decodeURIComponent(rawSlug);
  } catch {
    return false;
  }
  if (!slug || slug === PLACEHOLDER_SLUG) return false;

  const base = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL ?? "")
    .trim()
    .replace(/\/+$/, "");
  const key = (
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ??
    process.env.SUPABASE_ANON_KEY ??
    process.env.SUPABASE_SERVICE_ROLE_KEY ??
    ""
  ).trim();
  if (!base || !key) return null;

  const table = section === "blog" ? "blog_posts" : "projects";
  const query = `${base}/rest/v1/${table}?select=slug&slug=eq.${encodeURIComponent(slug)}&status=eq.published&limit=1`;

  try {
    const response = await fetch(query, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;
    const rows: unknown = await response.json();
    return Array.isArray(rows) && rows.length > 0;
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  /* Admin: verify the signed session before the route runs so unauthenticated
     requests receive a real HTTP redirect (the admin pages also re-check). */
  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    const token = request.cookies.get(ADMIN_COOKIE)?.value;
    const authenticated = await verifySessionToken(token);
    if (pathname === "/admin/login") {
      if (authenticated) {
        const url = request.nextUrl.clone();
        url.pathname = "/admin";
        url.search = "";
        return NextResponse.redirect(url, 307);
      }
      return NextResponse.next();
    }
    if (!authenticated) {
      const url = request.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = "";
      return NextResponse.redirect(url, 307);
    }
    return NextResponse.next();
  }

  if (pathname === "/en" || pathname.startsWith("/en/")) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
    return NextResponse.redirect(url, 308);
  }

  const exists = await detailSlugState(pathname);
  if (exists === false) {
    const locale = pathname === "/id" || pathname.startsWith("/id/") ? "id" : "en";
    const url = request.nextUrl.clone();
    url.pathname = `/${locale}/__not-found`;
    url.search = "";
    return NextResponse.rewrite(url);
  }

  if (pathname === "/id" || pathname.startsWith("/id/")) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/en${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!api|_next|images|.*\\..*).*)"],
};
