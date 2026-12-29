import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import {
  allPairSlugs,
  pairSlug,
  parsePairSlug,
} from "@/lib/sign-pairs";
import {
  getAllPairContentSlugs,
  getPairBySlug,
  pairEssayWordCount,
  PAIR_ESSAY_HEADINGS,
} from "@/lib/pair-content";
import { resolvePairParam } from "@/lib/pair-routing";

describe("pair routing helpers", () => {
  it("redirects reverse slugs to the alphabetical canonical", () => {
    const resolved = resolvePairParam("leo-and-aries");
    expect(resolved).toEqual({
      canonical: "aries-and-leo",
      needsRedirect: true,
    });
    expect(pairSlug("leo", "aries")).toBe("aries-and-leo");
  });

  it("treats unknown slugs as unresolved", () => {
    expect(resolvePairParam("aries-and-notasign")).toBeNull();
    expect(parsePairSlug("not-a-pair")).toBeNull();
  });

  it("keeps canonical slugs unredirected", () => {
    expect(resolvePairParam("aries-and-leo")).toEqual({
      canonical: "aries-and-leo",
      needsRedirect: false,
    });
  });
});

describe("pair MDX content", () => {
  it("has an MDX file for every canonical pair", () => {
    const slugs = allPairSlugs();
    expect(slugs).toHaveLength(78);
    const files = getAllPairContentSlugs();
    expect(files.sort()).toEqual([...slugs].sort());
  });

  it("loads unique essays with required headings, FAQs, and minimum length", () => {
    const wordCounts: number[] = [];
    for (const slug of allPairSlugs()) {
      const pair = getPairBySlug(slug);
      expect(pair).not.toBeNull();
      expect(pair!.source).toBe("mdx");
      expect(pair!.frontmatter.tagline.length).toBeGreaterThan(0);
      expect(pair!.frontmatter.description.length).toBeGreaterThan(0);
      expect(pair!.frontmatter.faqs.length).toBeGreaterThanOrEqual(4);
      expect(pair!.frontmatter.faqs.length).toBeLessThanOrEqual(6);
      for (const heading of PAIR_ESSAY_HEADINGS) {
        expect(pair!.content).toContain(`## ${heading}`);
      }
      const words = pairEssayWordCount(pair!.content);
      wordCounts.push(words);
      expect(words).toBeGreaterThanOrEqual(700);
      const firstFaq = pair!.frontmatter.faqs[0];
      expect(firstFaq.a).not.toBe(pair!.frontmatter.description);
    }
    expect(Math.min(...wordCounts)).toBeGreaterThanOrEqual(700);
  });

  it("does not keep reverse-order filenames", () => {
    const dir = path.join(process.cwd(), "content", "pairs");
    const files = fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
    for (const file of files) {
      const slug = file.replace(/\.mdx$/, "");
      const parsed = parsePairSlug(slug);
      expect(parsed).not.toBeNull();
      expect(pairSlug(parsed![0], parsed![1])).toBe(slug);
    }
  });
});
