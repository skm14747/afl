import { defaultLocale } from "@/i18n/locales";
import { pairSlug, parsePairSlug } from "@/lib/sign-pairs";

/** Locale-aware path for a canonical pair page. */
export function pairPagePath(locale: string, canonicalSlug: string): string {
  const prefix = locale === defaultLocale ? "" : `/${locale}`;
  return `${prefix}/compatibility/${canonicalSlug}`;
}

/**
 * Resolve a URL pair segment.
 * - unknown / malformed → null (caller should notFound)
 * - reverse order → canonical slug to redirect toward
 * - canonical → same slug
 */
export function resolvePairParam(pair: string): {
  canonical: string;
  needsRedirect: boolean;
} | null {
  const parsed = parsePairSlug(pair);
  if (!parsed) return null;
  const canonical = pairSlug(parsed[0], parsed[1]);
  return { canonical, needsRedirect: pair !== canonical };
}
