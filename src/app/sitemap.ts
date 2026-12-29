import type { MetadataRoute } from "next";
import { defaultLocale, locales, type Locale } from "@/i18n/locales";
import { isIndexableLocaleRoute } from "@/i18n/translated-routes";
import { getSitemapTools } from "@/lib/tool-registry";
import { allPairSlugs } from "@/lib/sign-pairs";
import { getAllGuideSlugs } from "@/lib/editorial-content";
import { getAllPostSlugs } from "@/lib/blog";
import { absoluteLocaleUrl, buildHreflangLanguages } from "@/lib/seo";

function indexableLocales(href: string): Locale[] {
  return locales.filter((loc) => isIndexableLocaleRoute(loc, href));
}

function pushIndexableEntries(
  entries: MetadataRoute.Sitemap,
  href: string,
  now: Date,
  options: {
    priority: number;
    changeFrequency: "weekly" | "monthly";
    images?: string[];
  },
) {
  const availableLocales = indexableLocales(href);
  if (availableLocales.length === 0) return;

  const languages = buildHreflangLanguages(href);

  for (const loc of availableLocales) {
    const isDefault = loc === defaultLocale;
    entries.push({
      url: absoluteLocaleUrl(loc, href),
      lastModified: now,
      changeFrequency: options.changeFrequency,
      priority: isDefault
        ? options.priority
        : Math.max(0.3, Number((options.priority - 0.1).toFixed(1))),
      images: isDefault ? options.images : undefined,
      alternates: { languages },
    });
  }
}

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const ogImageUrl = "https://www.astrologyforlove.com/opengraph-image";

  const routes: { href: string; priority: number }[] = [
    { href: "/", priority: 1 },
    { href: "/about", priority: 0.5 },
    { href: "/privacy", priority: 0.3 },
    { href: "/terms", priority: 0.3 },
    { href: "/contact", priority: 0.3 },
    ...getSitemapTools().map((tool) => ({
      href: `/${tool.id}`,
      priority: tool.sitemapPriority,
    })),
  ];

  const entries: MetadataRoute.Sitemap = [];

  for (const route of routes) {
    pushIndexableEntries(entries, route.href, now, {
      priority: route.priority,
      changeFrequency: "weekly",
      images: route.href === "/" ? [ogImageUrl] : undefined,
    });
  }

  pushIndexableEntries(entries, "/blog", now, {
    priority: 0.7,
    changeFrequency: "weekly",
  });

  for (const postSlug of getAllPostSlugs()) {
    pushIndexableEntries(entries, `/blog/${postSlug}`, now, {
      priority: 0.6,
      changeFrequency: "monthly",
    });
  }

  pushIndexableEntries(entries, "/compatibility", now, {
    priority: 0.8,
    changeFrequency: "weekly",
  });

  pushIndexableEntries(entries, "/guides", now, {
    priority: 0.8,
    changeFrequency: "weekly",
  });

  for (const guideSlug of getAllGuideSlugs()) {
    pushIndexableEntries(entries, `/guides/${guideSlug}`, now, {
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  for (const slug of allPairSlugs()) {
    pushIndexableEntries(entries, `/compatibility/${slug}`, now, {
      priority: 0.7,
      changeFrequency: "monthly",
    });
  }

  return entries;
}
