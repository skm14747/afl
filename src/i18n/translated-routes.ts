/**
 * Per-locale translated-route allowlist.
 *
 * A draft locale stays noindex everywhere EXCEPT the hrefs listed here.
 * When an href is listed for a locale, that one URL:
 *   - drops noindex (middleware and layout)
 *   - gets lang={locale} instead of lang="en"
 *   - appears in the sitemap with hreflang
 *
 * Adding an entry here does NOT flip the whole locale to "published".
 * It only opens one page at a time.
 */

import { isPublishedLocale, locales, type Locale } from "./locales";

/**
 * Map of locale → set of internal hrefs that have been translated.
 * Use the internal href (the key in routing.pathnames), not the localized slug.
 * Nested paths such as /blog/[slug] use the unprefixed path.
 *
 * Hindi kundli matching and Indonesian weton jodoh are fully translated.
 * Internal hrefs are allowlisted so those locale URLs can be indexed.
 */
export const translatedRoutes: Partial<Record<Locale, Set<string>>> = {
  hi: new Set(["/kundli-matching"]),
  id: new Set(["/weton-jodoh"]),
};

/** Check whether a specific href is translated for a draft locale. */
export function isTranslatedRoute(locale: Locale, href: string): boolean {
  return translatedRoutes[locale]?.has(href) ?? false;
}

/**
 * A locale URL is indexable only when the locale is published, or when this
 * internal href is allowlisted for a draft locale.
 */
export function isIndexableLocaleRoute(locale: string, href: string): boolean {
  if (!locales.some((item) => item === locale)) return false;
  if (isPublishedLocale(locale)) return true;
  return isTranslatedRoute(locale as Locale, href);
}
