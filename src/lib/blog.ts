import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

/**
 * Blog slugs that permanently redirect to winning /guides URLs.
 * Excluded from listing helpers so the sitemap, hub, and related reading
 * only surface remaining unique essays.
 */
export const REDIRECTED_BLOG_SLUGS = new Set([
  "zodiac-compatibility-guide",
  "venus-in-signs-guide",
  "synastry-explained",
  "guna-milan-explained",
  "twin-flame-astrology",
  "moon-signs-emotional-needs",
  "composite-vs-synastry",
  "breakup-astrology",
  "numerology-love-guide",
  "moon-phases-love",
  "venus-mars-chemistry",
  "saturn-in-love",
]);

/** Winning guide slug for each redirected blog slug. */
export const BLOG_TO_GUIDE: Record<string, string> = {
  "zodiac-compatibility-guide": "zodiac-compatibility-guide",
  "venus-in-signs-guide": "venus-in-signs-guide",
  "synastry-explained": "synastry-explained",
  "guna-milan-explained": "guna-milan-explained",
  "twin-flame-astrology": "twin-flame-astrology",
  "moon-signs-emotional-needs": "moon-signs-emotional-needs",
  "composite-vs-synastry": "composite-vs-synastry",
  "breakup-astrology": "breakup-astrology",
  "numerology-love-guide": "numerology-love-guide",
  "moon-phases-love": "moon-phases-love",
  "venus-mars-chemistry": "venus-mars-chemistry",
  "saturn-in-love": "saturn-and-commitment",
};

export interface BlogFrontmatter {
  title: string;
  description: string;
  publishedAt: string;
  updatedAt?: string;
  category: "guides" | "astrology-101" | "relationships" | "how-to";
  tags: string[];
  relatedTools: string[];
}

export interface BlogPost {
  slug: string;
  frontmatter: BlogFrontmatter;
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  frontmatter: BlogFrontmatter;
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .filter((slug) => !REDIRECTED_BLOG_SLUGS.has(slug));
}

export function getAllPosts(): BlogPostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      const raw = fs.readFileSync(path.join(BLOG_DIR, `${slug}.mdx`), "utf-8");
      const { data } = matter(raw);
      return { slug, frontmatter: data as BlogFrontmatter };
    })
    .sort(
      (a, b) =>
        new Date(b.frontmatter.publishedAt).getTime() -
        new Date(a.frontmatter.publishedAt).getTime(),
    );
}

export function getPostBySlug(slug: string): BlogPost | null {
  if (REDIRECTED_BLOG_SLUGS.has(slug)) return null;
  const filePath = path.join(BLOG_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);
  return { slug, frontmatter: data as BlogFrontmatter, content };
}

export function getPostsByTool(toolId: string): BlogPostMeta[] {
  return getAllPosts().filter((p) =>
    p.frontmatter.relatedTools.includes(toolId),
  );
}
