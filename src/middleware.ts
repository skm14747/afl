import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { defaultLocale, type Locale } from "./i18n/locales";
import { isIndexableLocaleRoute } from "./i18n/translated-routes";

const intlMiddleware = createMiddleware(routing);

function restPathForLocale(pathname: string, locale: string): string {
  if (locale !== defaultLocale) {
    const prefix = `/${locale}`;
    if (pathname === prefix) return "/";
    if (pathname.startsWith(`${prefix}/`)) {
      return pathname.slice(prefix.length) || "/";
    }
  }
  return pathname || "/";
}

/**
 * Reverse-resolve the internal href from a request pathname.
 * e.g. "/de/partnerhoroskop" → "/synastry-chart"
 * Nested /blog/*, /guides/*, /compatibility/* keep the unprefixed path.
 */
function resolveHref(locale: string, pathname: string): string {
  const restPath = restPathForLocale(pathname, locale);
  const pathnames = routing.pathnames as Record<string, string | Record<string, string>>;
  for (const [href, mapping] of Object.entries(pathnames)) {
    if (typeof mapping === "string") {
      if (mapping === restPath) return href;
    } else if (mapping[locale as Locale] === restPath) {
      return href;
    }
  }
  return restPath;
}

const WWW_HOST = "www.astrologyforlove.com";

export default function middleware(request: NextRequest) {
  // Force non-www → www redirect (308 Permanent)
  const host = request.headers.get("host") ?? request.nextUrl.host;
  if (
    host === "astrologyforlove.com" &&
    process.env.NODE_ENV === "production"
  ) {
    const url = request.nextUrl.clone();
    url.host = WWW_HOST;
    url.port = "";
    return NextResponse.redirect(url, 308);
  }

  // Let Next.js serve sitemap.xml, robots.txt, and other static assets
  // directly — next-intl must not rewrite these to a locale-prefixed path.
  if (/\.\w+$/.test(request.nextUrl.pathname)) {
    return NextResponse.next();
  }

  const response = intlMiddleware(request);

  const pathname = request.nextUrl.pathname;
  const segments = pathname.split("/").filter(Boolean);
  const locale = segments[0] && routing.locales.includes(segments[0] as never)
    ? segments[0]
    : defaultLocale;

  const href = resolveHref(locale, pathname);
  if (!isIndexableLocaleRoute(locale, href)) {
    response.headers.set("X-Robots-Tag", "noindex, follow");
  }

  // next-intl adds a Link header with hreflang for ALL configured locales.
  // Keep only indexable language versions plus x-default.
  const linkHeader = response.headers.get("link");
  if (linkHeader) {
    const filtered = linkHeader
      .split(",")
      .map((part) => part.trim())
      .filter((part) => {
        const langMatch = part.match(/hreflang="([^"]+)"/);
        if (!langMatch) return true;
        const lang = langMatch[1];
        if (lang === "x-default") return true;
        return isIndexableLocaleRoute(lang, href);
      })
      .join(", ");

    if (filtered) {
      response.headers.set("link", filtered);
    } else {
      response.headers.delete("link");
    }
  }

  return response;
}

export const config = {
  matcher: [
    "/",
    "/(en|es|fr|de|pt|hi|it|ja|id|ar)/:path*",
    "/((?!_next|_vercel|api|icon|apple-icon|opengraph-image|sitemap|robots|manifest|.*\\..*).*)",
  ],
};
