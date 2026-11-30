import { NextRequest, NextResponse } from "next/server";
import { legacyBlogFallbackRedirects } from "@/data/legacy-blog-fallback-redirects";
import { legacyActivationBlogRedirectSlugs } from "@/data/legacy-blog-redirect-slugs";
import { legacyStaticRedirects } from "@/data/legacy-static-redirects";

const legacyBlogSlugSet = new Set<string>(legacyActivationBlogRedirectSlugs);

const blogFallbacks = new Map(Object.entries(legacyBlogFallbackRedirects));
const staticRedirects = new Map(Object.entries(legacyStaticRedirects));

function legacyRedirect(slug: string) {
  return blogFallbacks.get(slug) ?? staticRedirects.get(`/${slug}`) ??
    (legacyBlogSlugSet.has(slug) ? `/resources/blog/${slug}` : undefined);
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.includes(".") || pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  const trimmedPath = pathname.replace(/\/+$/, "") || "/";
  const slug = trimmedPath.slice(1);
  const legacyTarget = slug && !slug.includes("/") ? legacyRedirect(slug) : undefined;
  const canNormalize = request.method === "GET" || request.method === "HEAD";
  const destination = legacyTarget ?? (canNormalize ? trimmedPath : pathname);
  if (destination === pathname) return NextResponse.next();

  const target = new URL(request.url);
  target.pathname = destination;
  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: ["/((?!_next/|api/|studio(?:/|$)).*)"]
};
