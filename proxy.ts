import { NextResponse, type NextRequest } from "next/server";
import { ADMIN_COOKIE, verifySessionToken } from "@/lib/admin/session";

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
