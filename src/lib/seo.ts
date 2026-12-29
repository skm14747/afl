import type { Metadata } from "next";
import { getPathname } from "@/i18n/navigation";
import { defaultLocale, locales, type Locale } from "@/i18n/locales";
import { isIndexableLocaleRoute } from "@/i18n/translated-routes";

const SITE = "https://www.astrologyforlove.com";

export { isIndexableLocaleRoute };

/** Keep googleBot preview directives when a route is indexable. */
export const indexFollowRobots: NonNullable<Metadata["robots"]> = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

/** Draft-locale robots. Keep googleBot preview directives aligned with the root layout. */
export const noindexFollowRobots: NonNullable<Metadata["robots"]> = {
  index: false,
  follow: true,
  googleBot: {
    index: false,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
};

export function robotsForLocaleRoute(
  locale: string,
  href: string,
): NonNullable<Metadata["robots"]> {
  return isIndexableLocaleRoute(locale, href)
    ? indexFollowRobots
    : noindexFollowRobots;
}

/** Open Graph locale tags keyed by app locale. */
export const ogLocaleByLocale: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  fr: "fr_FR",
  de: "de_DE",
  pt: "pt_PT",
  hi: "hi_IN",
  it: "it_IT",
  ja: "ja_JP",
  id: "id_ID",
  ar: "ar_AR",
};

type AppHref = Parameters<typeof getPathname>[0]["href"];

/** Absolute locale URL via next-intl pathnames. Never emits /en/. */
export function absoluteLocaleUrl(locale: Locale, href: string): string {
  const path = getPathname({ locale, href: href as AppHref });
  if (!path || path === "/") return SITE;
  return `${SITE}${path.startsWith("/") ? path : `/${path}`}`;
}

export function ogLocaleForRoute(locale: string, href: string): string {
  if (isIndexableLocaleRoute(locale, href) && locale in ogLocaleByLocale) {
    return ogLocaleByLocale[locale as Locale];
  }
  return ogLocaleByLocale.en;
}

/** Canonical is the self URL when the locale route is indexable, otherwise English x-default. */
export function canonicalForLocaleRoute(locale: string, href: string): string {
  if (isIndexableLocaleRoute(locale, href)) {
    return absoluteLocaleUrl(locale as Locale, href);
  }
  return absoluteLocaleUrl(defaultLocale, href);
}

/**
 * Build hreflang languages map for a given internal href.
 * Lists only indexable language versions plus x-default.
 */
export function buildHreflangLanguages(href: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of locales) {
    if (isIndexableLocaleRoute(l, href)) {
      languages[l] = absoluteLocaleUrl(l, href);
    }
  }
  languages["x-default"] = absoluteLocaleUrl(defaultLocale, href);
  return languages;
}

/**
 * Build Metadata with canonical, hreflang, and OpenGraph for a tool page.
 *
 * Keep this helper synchronous. Callers await params.locale and pass it in.
 * Canonical is the self URL when the locale route is indexable, else x-default.
 * robots follow the same indexability rule so allowlisted draft URLs can
 * override the [locale] layout's draft-locale noindex.
 */
export function toolMetadata({
  title,
  description,
  ogTitle,
  ogDescription,
  href,
  locale,
}: {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  href: string;
  locale: string;
}): Metadata {
  const languages = buildHreflangLanguages(href);
  const canonical = canonicalForLocaleRoute(locale, href);

  return {
    title,
    description,
    robots: robotsForLocaleRoute(locale, href),
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      title: ogTitle,
      description: ogDescription,
      url: canonical,
      siteName: "AstrologyForLove",
      type: "website",
      locale: ogLocaleForRoute(locale, href),
      images: [
        {
          url: `${SITE}/opengraph-image`,
          width: 1200,
          height: 630,
          alt: "AstrologyForLove — Free Zodiac Compatibility Calculators",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: ogDescription,
      images: [`${SITE}/opengraph-image`],
    },
  };
}
