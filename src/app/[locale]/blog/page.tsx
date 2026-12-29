import { getAllPosts } from "@/lib/blog";
import { MainHeader } from "@/components/layout/MainHeader";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Link } from "@/i18n/navigation";
import { ChevronRight, BookOpen, Calendar } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  buildHreflangLanguages,
  canonicalForLocaleRoute,
  ogLocaleForRoute,
} from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const canonical = canonicalForLocaleRoute(locale, "/blog");

  return {
    title: "Blog — Love Astrology Essays",
    description:
      "Essays on the four elements in love, attachment styles and the chart, and Mars through the twelve signs. Longer how-to guides live on the Guides hub.",
    alternates: {
      canonical,
      languages: buildHreflangLanguages("/blog"),
    },
    openGraph: {
      title: "Blog — AstrologyForLove",
      description:
        "Remaining love astrology essays: elements, attachment styles, and Mars in signs.",
      url: canonical,
      siteName: "AstrologyForLove",
      type: "website",
      locale: ogLocaleForRoute(locale, "/blog"),
    },
  };
}

const CATEGORY_LABELS: Record<string, string> = {
  guides: "Guides",
  "astrology-101": "Astrology 101",
  relationships: "Relationships",
  "how-to": "How-To",
};

export default async function BlogIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  // Keeps the page prerendered. Posts are read from disk, which only exists at
  // build time: rendered per request on Workers, the list would be empty.
  const { locale } = await params;
  setRequestLocale(locale);

  const posts = getAllPosts();

  return (
    <>
      <MainHeader />
      <main id="main-content" className="flex-1 pt-[60px]">
        <div className="bg-immersive text-[var(--moonlight-cream)] py-16 md:py-20 relative overflow-hidden">
          <Container size="standard" className="relative">
            <nav
              className="flex items-center gap-1.5 text-xs text-[var(--neutral-400)] mb-8"
              aria-label="Breadcrumb"
            >
              <Link
                href="/"
                className="hover:text-[var(--cosmic-rose)] transition-colors"
              >
                Home
              </Link>
              <ChevronRight className="w-3 h-3" aria-hidden />
              <span className="text-[var(--cosmic-rose)]">Blog</span>
            </nav>
            <div className="text-center">
              <div className="flex justify-center mb-5">
                <div className="w-14 h-14 rounded-full glass-dark flex items-center justify-center border border-[var(--cosmic-rose)]/15">
                  <BookOpen className="w-7 h-7 text-[var(--champagne-gold)]" />
                </div>
              </div>
              <h1
                className="text-[var(--moonlight-cream)] mb-4"
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-h1)",
                  lineHeight: "var(--leading-heading)",
                  fontWeight: 500,
                  letterSpacing: "-0.01em",
                }}
              >
                Love Astrology Blog
              </h1>
              <p className="text-[var(--neutral-300)] max-w-2xl mx-auto leading-[1.7] text-[0.95rem]">
                Three remaining essays: how the four elements shape
                relationships, how attachment styles map onto the chart, and
                how Mars through the twelve signs handles desire and conflict.
                Compatibility, Venus, synastry, and other how-to guides now
                live on the{" "}
                <Link
                  href={"/guides" as never}
                  className="text-[var(--cosmic-rose)] underline underline-offset-2 hover:text-[var(--champagne-gold)]"
                >
                  Guides
                </Link>{" "}
                hub.
              </p>
            </div>
          </Container>
        </div>

        <Container size="standard" className="py-12 md:py-16">
          <section className="max-w-3xl mx-auto mb-14 space-y-5">
            <h2
              className="mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h3)",
                fontWeight: 500,
              }}
            >
              What this blog still covers
            </h2>
            <p className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              The three essays below are original pieces that do not duplicate a
              guide. Elements in Love explains how Fire, Earth, Air, and Water
              set the default rhythm of a relationship before any calculator
              score is involved. Attachment Styles and Astrology maps anxious,
              avoidant, and secure patterns onto the Moon, Venus, Saturn, and
              the fourth house. Mars in Signs walks through desire, pursuit,
              and conflict style for all twelve placements.
            </p>
            <p className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              Longer reference articles — zodiac compatibility method, Venus in
              every sign, synastry, composite versus synastry, guna milan,
              Moon-sign needs, Saturn and commitment, breakups, numerology, moon
              phases, Venus-Mars chemistry, and twin-flame chart markers — now
              live on the Guides hub. Old blog URLs for those topics permanently
              redirect there so readers and crawlers land on one canonical
              article.
            </p>
            <p className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              Use a blog essay when you want a single theme explained in prose.
              Use a guide when you need a structured walkthrough with FAQs and
              related calculators. Use a calculator when you want the chart math
              run in your browser. None of these pages send birth data to a
              server.
            </p>
            <h2
              className="pt-4 mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h3)",
                fontWeight: 500,
              }}
            >
              How to read these essays with a chart
            </h2>
            <p className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              Start with the Sun-sign or element sketch only as a first filter.
              Then check Moon for emotional weather, Venus for how affection is
              given, and Mars for how conflict starts. If two people look easy
              as Sun signs and difficult as Moons, the essay on attachment and
              the Moon-sign guide will explain more than a compatibility
              percentage. If chemistry is the question, read Mars in signs and
              then run the Venus-Mars calculator with real birth data.
            </p>
            <p className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              Astrology describes patterns. It does not decide whether two
              people should stay together. These essays are written so a reader
              can name a dynamic, test it against lived experience, and then
              use a chart tool without treating any score as a verdict.
            </p>
          </section>
          {posts.length === 0 ? (
            <p className="text-center text-[var(--color-muted-fg)]">
              No posts yet. Check back soon.
            </p>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}` as never}
                  className="group block rounded-[var(--radius-xl)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)] p-6 transition-all hover:border-[var(--cosmic-rose)]/40 hover:shadow-[var(--shadow-md)]"
                >
                  <span className="inline-block text-[10px] uppercase tracking-[0.15em] font-semibold text-[var(--cosmic-rose)] mb-3">
                    {CATEGORY_LABELS[post.frontmatter.category] ??
                      post.frontmatter.category}
                  </span>
                  <h2 className="text-lg font-medium mb-2 group-hover:text-[var(--crimson-love)] transition-colors leading-snug">
                    {post.frontmatter.title}
                  </h2>
                  <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed line-clamp-3 mb-4">
                    {post.frontmatter.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-[var(--neutral-500)]">
                    <Calendar className="w-3 h-3" aria-hidden />
                    <time dateTime={post.frontmatter.publishedAt}>
                      {new Date(
                        post.frontmatter.publishedAt,
                      ).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </Container>
      </main>
      <Footer />
    </>
  );
}
