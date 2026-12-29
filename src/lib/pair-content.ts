/**
 * Pair-page MDX loader.
 *
 * Essays live in content/pairs/{canonical-slug}.mdx.
 * PAIR_INSIGHTS in sign-pairs.ts remains the fallback until a file exists.
 */

import fs from "fs";
import path from "path";
import matter from "gray-matter";
import {
  getPairInsight,
  pairSlug,
  parsePairSlug,
  type ZodiacSign,
} from "@/lib/sign-pairs";

const PAIRS_DIR = path.join(process.cwd(), "content", "pairs");

export const PAIR_ESSAY_HEADINGS = [
  "Love and romance",
  "Sexual chemistry",
  "Friendship",
  "Conflict and communication",
  "Strengths and growth",
  "How to make it work",
] as const;

export interface PairFaq {
  q: string;
  a: string;
}

export interface PairFrontmatter {
  tagline: string;
  description: string;
  strengths: string[];
  challenges: string[];
  faqs: PairFaq[];
}

export interface PairContent {
  slug: string;
  sign1: ZodiacSign;
  sign2: ZodiacSign;
  frontmatter: PairFrontmatter;
  content: string;
  source: "mdx" | "fallback";
}

export function getAllPairContentSlugs(): string[] {
  if (!fs.existsSync(PAIRS_DIR)) return [];
  return fs
    .readdirSync(PAIRS_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

function fallbackFaqs(
  s1: ZodiacSign,
  s2: ZodiacSign,
  description: string,
): PairFaq[] {
  const n1 = s1.charAt(0).toUpperCase() + s1.slice(1);
  const n2 = s2.charAt(0).toUpperCase() + s2.slice(1);
  return [
    {
      q: `What should ${n1} and ${n2} check beyond Sun signs?`,
      a: `Sun signs describe core identity, not the whole relationship. Moon signs show emotional needs, Venus shows love style, and Mars shows desire and conflict. A synastry chart compares those layers with real birth data.`,
    },
    {
      q: `Can a low Sun-sign score still work for ${n1} and ${n2}?`,
      a: `Yes. A Sun-sign score measures elemental and aspect harmony between two signs. Many lasting partnerships have challenging Sun combinations and supportive Moons, Venuses, or Saturn contacts. Treat the score as a conversation starter, not a verdict.`,
    },
    {
      q: `How do ${n1} and ${n2} usually show care?`,
      a: description,
    },
    {
      q: `Is this reading the same if the signs are reversed?`,
      a: `${n1} and ${n2} share one canonical page because Sun-sign pairing is unordered. Individual charts still differ: who has which Moon, Venus, and rising sign changes the lived dynamic.`,
    },
  ];
}

function fallbackBody(description: string, strengths: string[], challenges: string[]): string {
  return [
    `## Love and romance`,
    ``,
    description,
    ``,
    `## Sexual chemistry`,
    ``,
    `Physical chemistry between these signs follows the same Sun-sign story as the romance: attraction is real, and it is only one layer of the chart.`,
    ``,
    `## Friendship`,
    ``,
    `As friends, these signs can rely on the strengths below while watching the growth areas.`,
    ``,
    `## Conflict and communication`,
    ``,
    challenges.map((c) => `- ${c}`).join("\n"),
    ``,
    `## Strengths and growth`,
    ``,
    strengths.map((s) => `- ${s}`).join("\n"),
    ``,
    `## How to make it work`,
    ``,
    `Use the strengths on purpose, name the growth areas early, and check Moon, Venus, and Mars before treating a Sun-sign sketch as the full relationship.`,
  ].join("\n");
}

/**
 * Load pair content by any parseable slug (canonical or reverse).
 * Returns null only when the slug is not a valid sign pair.
 */
export function getPairBySlug(slug: string): PairContent | null {
  const parsed = parsePairSlug(slug);
  if (!parsed) return null;

  const canonical = pairSlug(parsed[0], parsed[1]);
  const filePath = path.join(PAIRS_DIR, `${canonical}.mdx`);

  if (fs.existsSync(filePath)) {
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);
    const fm = data as PairFrontmatter;
    return {
      slug: canonical,
      sign1: parsed[0] <= parsed[1] ? parsed[0] : parsed[1],
      sign2: parsed[0] <= parsed[1] ? parsed[1] : parsed[0],
      frontmatter: {
        tagline: fm.tagline ?? "",
        description: fm.description ?? "",
        strengths: Array.isArray(fm.strengths) ? fm.strengths : [],
        challenges: Array.isArray(fm.challenges) ? fm.challenges : [],
        faqs: Array.isArray(fm.faqs) ? fm.faqs : [],
      },
      content,
      source: "mdx",
    };
  }

  const insight = getPairInsight(parsed[0], parsed[1]);
  if (!insight) return null;

  const [a, b] = canonical.split("-and-") as [ZodiacSign, ZodiacSign];
  return {
    slug: canonical,
    sign1: a,
    sign2: b,
    frontmatter: {
      tagline: insight.tagline,
      description: insight.description,
      strengths: insight.strengths,
      challenges: insight.challenges,
      faqs: fallbackFaqs(a, b, insight.description),
    },
    content: fallbackBody(
      insight.description,
      insight.strengths,
      insight.challenges,
    ),
    source: "fallback",
  };
}

export function pairEssayWordCount(content: string): number {
  const text = content
    .replace(/^---[\s\S]*?---/, "")
    .replace(/[#*_`>\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (!text) return 0;
  return text.split(" ").length;
}
