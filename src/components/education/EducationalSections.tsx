import { Link } from "@/i18n/navigation";
import {
  BLOG_TO_GUIDE,
  getPostBySlug,
  getPostsByTool,
  REDIRECTED_BLOG_SLUGS,
} from "@/lib/blog";
import { getGuideBySlug } from "@/lib/editorial-content";
import { getToolById } from "@/lib/tool-registry";
import {
  BookOpen,
  Lightbulb,
  Stars,
  ArrowRight,
} from "lucide-react";

export interface EducationalContent {
  toolId: string;
  howItWorks: {
    title?: string;
    paragraphs: string[];
  };
  whatThisTellsYou: {
    title?: string;
    points: { heading: string; body: string }[];
  };
  astrologyBehindIt: {
    title?: string;
    paragraphs: string[];
  };
  extraSections?: {
    title: string;
    paragraphs?: string[];
    table?: {
      caption?: string;
      headers: string[];
      rows: string[][];
    };
  }[];
}

interface RelatedReadingItem {
  key: string;
  href: string;
  kicker: string;
  title: string;
  description: string;
}

function SectionHeading({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-9 h-9 rounded-full flex items-center justify-center bg-[var(--cosmic-rose)]/10 border border-[var(--cosmic-rose)]/15">
        {icon}
      </div>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "var(--text-h3)",
          fontWeight: 500,
          lineHeight: "var(--leading-heading)",
        }}
      >
        {children}
      </h2>
    </div>
  );
}

function getRelatedReading(toolId: string): RelatedReadingItem[] {
  const items: RelatedReadingItem[] = [];
  const seen = new Set<string>();

  const pushGuide = (slug: string) => {
    if (seen.has(`guide:${slug}`)) return;
    const guide = getGuideBySlug(slug);
    if (!guide) return;
    seen.add(`guide:${slug}`);
    items.push({
      key: `guide:${slug}`,
      href: `/guides/${slug}`,
      kicker: "Guide",
      title: guide.title,
      description: guide.metaDescription,
    });
  };

  const pushBlog = (
    slug: string,
    title: string,
    description: string,
    category: string,
  ) => {
    if (seen.has(`blog:${slug}`) || REDIRECTED_BLOG_SLUGS.has(slug)) return;
    seen.add(`blog:${slug}`);
    items.push({
      key: `blog:${slug}`,
      href: `/blog/${slug}`,
      kicker: category,
      title,
      description,
    });
  };

  const tool = getToolById(toolId);
  for (const slug of tool?.relatedEditorial ?? []) {
    if (getGuideBySlug(slug)) {
      pushGuide(slug);
      continue;
    }
    const redirectedGuideSlug = BLOG_TO_GUIDE[slug];
    if (redirectedGuideSlug) {
      pushGuide(redirectedGuideSlug);
      continue;
    }
    if (REDIRECTED_BLOG_SLUGS.has(slug)) continue;
    const post = getPostBySlug(slug);
    if (post) {
      pushBlog(
        post.slug,
        post.frontmatter.title,
        post.frontmatter.description,
        post.frontmatter.category,
      );
    }
  }

  for (const post of getPostsByTool(toolId)) {
    pushBlog(
      post.slug,
      post.frontmatter.title,
      post.frontmatter.description,
      post.frontmatter.category,
    );
  }

  return items;
}

function RelatedReading({ items }: { items: RelatedReadingItem[] }) {
  if (items.length === 0) return null;
  return (
    <section className="mt-16">
      <SectionHeading
        icon={<BookOpen className="w-4 h-4 text-[var(--cosmic-rose)]" />}
      >
        Related Reading
      </SectionHeading>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item) => (
          <Link
            key={item.key}
            href={item.href as never}
            className="group block rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] bg-[var(--color-surface)]/50 p-5 transition-all hover:border-[var(--cosmic-rose)]/40 hover:shadow-[var(--shadow-md)]"
          >
            <span className="text-[10px] uppercase tracking-[0.15em] font-semibold text-[var(--cosmic-rose)] mb-2 block">
              {item.kicker}
            </span>
            <h3 className="text-[0.95rem] font-medium leading-snug group-hover:text-[var(--crimson-love)] transition-colors mb-2">
              {item.title}
            </h3>
            <p className="text-xs text-[var(--color-muted-fg)] leading-relaxed line-clamp-2">
              {item.description}
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--cosmic-rose)] mt-3 group-hover:gap-2 transition-all">
              Read more <ArrowRight className="w-3 h-3" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

export function EducationalSections({
  content,
}: {
  content: EducationalContent;
}) {
  const relatedReading = getRelatedReading(content.toolId);

  return (
    <div className="mt-16 max-w-3xl mx-auto space-y-16">
      {/* How It Works */}
      <section>
        <SectionHeading
          icon={
            <Lightbulb className="w-4 h-4 text-[var(--champagne-gold)]" />
          }
        >
          {content.howItWorks.title ?? "How It Works"}
        </SectionHeading>
        <div className="space-y-4">
          {content.howItWorks.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]"
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* What This Tells You */}
      <section>
        <SectionHeading
          icon={<Stars className="w-4 h-4 text-[var(--cosmic-rose)]" />}
        >
          {content.whatThisTellsYou.title ?? "What This Tells You"}
        </SectionHeading>
        <div className="space-y-5">
          {content.whatThisTellsYou.points.map((point, i) => (
            <div key={i}>
              <h3 className="font-medium text-[0.95rem] mb-1">
                {point.heading}
              </h3>
              <p className="text-[var(--color-muted-fg)] leading-[1.7] text-[0.9rem]">
                {point.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* The Astrology Behind It */}
      <section>
        <SectionHeading
          icon={<BookOpen className="w-4 h-4 text-[var(--champagne-gold)]" />}
        >
          {content.astrologyBehindIt.title ?? "The Astrology Behind It"}
        </SectionHeading>
        <div className="space-y-4">
          {content.astrologyBehindIt.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]"
            >
              {p}
            </p>
          ))}
        </div>
      </section>

      {content.extraSections?.map((section) => (
        <section key={section.title}>
          <SectionHeading
            icon={<Stars className="w-4 h-4 text-[var(--cosmic-rose)]" />}
          >
            {section.title}
          </SectionHeading>
          {section.paragraphs && (
            <div className="space-y-4 mb-5">
              {section.paragraphs.map((p, i) => (
                <p
                  key={i}
                  className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]"
                >
                  {p}
                </p>
              ))}
            </div>
          )}
          {section.table && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse border border-[var(--color-border-subtle)]">
                {section.table.caption && (
                  <caption className="caption-bottom mt-2 text-xs text-[var(--color-muted-fg)] text-left">
                    {section.table.caption}
                  </caption>
                )}
                <thead>
                  <tr>
                    {section.table.headers.map((header) => (
                      <th
                        key={header}
                        className="border border-[var(--color-border-subtle)] bg-[var(--color-muted)]/50 px-3 py-2 text-left font-medium"
                      >
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {section.table.rows.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={cellIndex}
                          className="border border-[var(--color-border-subtle)] px-3 py-2 text-[var(--color-muted-fg)]"
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      ))}

      <RelatedReading items={relatedReading} />
    </div>
  );
}
