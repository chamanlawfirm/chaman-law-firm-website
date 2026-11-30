import { NextRequest, NextResponse } from "next/server";
import { legacyBlogFallbackRedirects } from "@/data/legacy-blog-fallback-redirects";
import { legacyActivationBlogRedirectSlugs } from "@/data/legacy-blog-redirect-slugs";
import { legacyStaticRedirects } from "@/data/legacy-static-redirects";

const legacyBlogSlugSet = new Set<string>(legacyActivationBlogRedirectSlugs);

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname.includes(".") || pathname.startsWith("/_next") || pathname.startsWith("/api")) {
    return NextResponse.next();
  }

  if (pathname.length > 1 && pathname.endsWith("/") && ["GET", "HEAD"].includes(request.method)) {
    const target = request.nextUrl.clone();
    target.pathname = pathname.replace(/\/+$/, "") || "/";
    return NextResponse.redirect(target, 308);
  }

  const parts = pathname.split("/").filter(Boolean);
  if (parts.length !== 1) return NextResponse.next();

  const slug = parts[0];
  const blogFallbackTarget = legacyBlogFallbackRedirects[slug];
  if (blogFallbackTarget) {
    const target = request.nextUrl.clone();
    target.pathname = blogFallbackTarget;
    return NextResponse.redirect(target, 308);
  }

  const staticTarget = legacyStaticRedirects[`/${slug}`];
  if (staticTarget) {
    const target = request.nextUrl.clone();
    target.pathname = staticTarget;
    return NextResponse.redirect(target, 308);
  }

  if (!legacyBlogSlugSet.has(slug)) return NextResponse.next();

  const target = request.nextUrl.clone();
  target.pathname = `/resources/blog/${slug}`;
  return NextResponse.redirect(target, 308);
}

export const config = {
  matcher: ["/((?!_next/|api/|studio(?:/|$)).*)"]
};
