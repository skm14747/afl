import { notFound, permanentRedirect } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { setRequestLocale } from "next-intl/server";
import { MainHeader } from "@/components/layout/MainHeader";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { PairScorePanel } from "@/components/compatibility/PairScorePanel";
import { pairMdxComponents } from "@/components/compatibility/pair-mdx";
import { getPairBySlug } from "@/lib/pair-content";
import { pairPagePath, resolvePairParam } from "@/lib/pair-routing";
import {
  parsePairSlug,
  SIGN_DISPLAY,
  ELEMENT_EMOJI,
  calculatePairScore,
  SIGNS,
  pairSlug,
} from "@/lib/sign-pairs";
import {
  Heart,
  Flame,
  ArrowRight,
  Star,
  Sparkles,
  Shield,
  ChevronRight,
} from "lucide-react";

const SITE = "https://www.astrologyforlove.com";

function relatedForSign(
  sign: (typeof SIGNS)[number],
  exclude: string,
): { slug: string; label: string }[] {
  return SIGNS.filter((s) => pairSlug(sign, s) !== exclude).map((s) => ({
    slug: pairSlug(sign, s),
    label:
      s === sign
        ? `${SIGN_DISPLAY[sign].name} & ${SIGN_DISPLAY[sign].name}`
        : `${SIGN_DISPLAY[sign].name} & ${SIGN_DISPLAY[s].name}`,
  }));
}

export default async function SignPairPage({
  params,
}: {
  params: Promise<{ pair: string; locale: string }>;
}) {
  const { pair, locale } = await params;
  setRequestLocale(locale);

  const resolved = resolvePairParam(pair);
  if (!resolved) notFound();
  if (resolved.needsRedirect) {
    permanentRedirect(pairPagePath(locale, resolved.canonical));
  }

  const parsed = parsePairSlug(resolved.canonical);
  if (!parsed) notFound();

  const content = getPairBySlug(resolved.canonical);
  if (!content) notFound();

  const [sign1, sign2] = parsed[0] <= parsed[1] ? parsed : [parsed[1], parsed[0]];
  const d1 = SIGN_DISPLAY[sign1];
  const d2 = SIGN_DISPLAY[sign2];
  const scores = calculatePairScore(sign1, sign2);
  const isSameSign = sign1 === sign2;
  const insight = content.frontmatter;

  const romance = Math.min(
    100,
    Math.max(30, scores.overall + (scores.aspectNature === "harmonious" ? 8 : -5)),
  );
  const emotion = Math.min(
    100,
    Math.max(
      30,
      scores.elementScore +
        (d1.element === "water" || d2.element === "water" ? 10 : 0),
    ),
  );
  const communication = Math.min(
    100,
    Math.max(
      30,
      scores.overall + (d1.element === "air" || d2.element === "air" ? 10 : -3),
    ),
  );
  const longTerm = Math.min(
    100,
    Math.max(
      30,
      scores.overall +
        (d1.modality === "fixed" || d2.modality === "fixed" ? 8 : -3),
    ),
  );

  const faqs = insight.faqs;
  const relatedSign1 = relatedForSign(sign1, resolved.canonical);
  const relatedSign2 = isSameSign
    ? []
    : relatedForSign(sign2, resolved.canonical);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `${SITE}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Compatibility",
            item: `${SITE}/compatibility`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: `${d1.name} and ${d2.name}`,
            item: `${SITE}/compatibility/${resolved.canonical}`,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <MainHeader theme="dark" />
      <main id="main-content" className="flex-1">
        <section className="bg-immersive text-[var(--moonlight-cream)] relative overflow-hidden bg-stars">
          <Container size="standard" className="py-20 md:py-28 relative text-center">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-1.5 text-xs text-[var(--neutral-400)] mb-8"
            >
              <Link href="/" className="hover:text-[var(--cosmic-rose)] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3" />
              <Link
                href="/compatibility"
                className="hover:text-[var(--cosmic-rose)] transition-colors"
              >
                Compatibility
              </Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-[var(--moonlight-cream)]">
                {d1.name} & {d2.name}
              </span>
            </nav>

            <div className="flex items-center justify-center gap-6 mb-6">
              <div className="flex flex-col items-center gap-1">
                <span className="text-5xl md:text-6xl">{d1.symbol}</span>
                <span className="text-sm font-medium text-[var(--cosmic-rose)]">
                  {d1.name}
                </span>
                <span className="text-[10px] text-[var(--neutral-400)]">
                  {d1.dates}
                </span>
              </div>
              <Heart className="w-8 h-8 text-[var(--crimson-love)] animate-pulse" />
              <div className="flex flex-col items-center gap-1">
                <span className="text-5xl md:text-6xl">{d2.symbol}</span>
                <span className="text-sm font-medium text-[var(--cosmic-rose)]">
                  {d2.name}
                </span>
                <span className="text-[10px] text-[var(--neutral-400)]">
                  {d2.dates}
                </span>
              </div>
            </div>

            <h1
              className="text-[var(--moonlight-cream)] mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 4vw, 2.8rem)",
                lineHeight: 1.15,
                fontWeight: 500,
              }}
            >
              {d1.name} and {d2.name} Compatibility
            </h1>

            {insight.tagline && (
              <p
                className="text-lg text-[var(--cosmic-rose)] italic mb-4"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {insight.tagline}
              </p>
            )}

            <p className="text-[var(--neutral-300)] max-w-xl mx-auto leading-relaxed">
              {insight.description ||
                `${d1.name} (${d1.element}) and ${d2.name} (${d2.element}) form a ${scores.aspectName.toLowerCase()} aspect. ${scores.elementLabel}.`}
            </p>
          </Container>
        </section>

        <section className="py-16 md:py-24">
          <Container size="standard">
            <div className="text-center mb-12">
              <h2
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "var(--text-h2)",
                  fontWeight: 500,
                }}
              >
                Compatibility Score
              </h2>
              <p className="mt-2 text-[var(--color-muted-fg)]">
                Based on Sun sign aspect, element pairing, and modality. Sun
                signs describe core identity, not the full birth chart.
              </p>
            </div>

            <PairScorePanel
              overall={scores.overall}
              romance={romance}
              emotion={emotion}
              communication={communication}
              longTerm={longTerm}
            />
          </Container>
        </section>

        <section className="py-16 bg-[var(--color-bg-alt)]">
          <Container size="standard">
            <h2
              className="text-center mb-12"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 500,
              }}
            >
              Element, aspect, and modality
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <Card variant="default" padding="lg">
                <div className="text-center">
                  <div className="text-3xl mb-3">
                    {ELEMENT_EMOJI[d1.element]}{" "}
                    {isSameSign ? "" : ELEMENT_EMOJI[d2.element]}
                  </div>
                  <h3 className="font-semibold mb-2">Element Pairing</h3>
                  <Badge
                    variant={
                      scores.elementScore >= 80
                        ? "success"
                        : scores.elementScore >= 60
                          ? "default"
                          : "error"
                    }
                    className="mb-3"
                  >
                    {d1.element.charAt(0).toUpperCase() + d1.element.slice(1)} +{" "}
                    {d2.element.charAt(0).toUpperCase() + d2.element.slice(1)}
                  </Badge>
                  <p className="text-sm text-[var(--color-muted-fg)]">
                    {scores.elementLabel}
                  </p>
                </div>
              </Card>

              <Card variant="default" padding="lg">
                <div className="text-center">
                  <div className="text-3xl mb-3">
                    <Sparkles className="w-8 h-8 mx-auto text-[var(--rose-gold)]" />
                  </div>
                  <h3 className="font-semibold mb-2">Zodiac Aspect</h3>
                  <Badge
                    variant={
                      scores.aspectScore >= 80
                        ? "success"
                        : scores.aspectScore >= 60
                          ? "default"
                          : "error"
                    }
                    className="mb-3"
                  >
                    {scores.aspectName} ({scores.aspectNature})
                  </Badge>
                  <p className="text-sm text-[var(--color-muted-fg)]">
                    {scores.aspectNature === "harmonious"
                      ? "This aspect indicates natural flow and ease between the signs."
                      : scores.aspectNature === "challenging"
                        ? "This square aspect creates friction that sparks growth through effort."
                        : scores.aspectNature === "intense"
                          ? "Same-sign conjunctions intensify shared traits — for better and for challenge."
                          : scores.aspectNature === "polarising"
                            ? "Opposite signs are magnetically attracted, each holding what the other lacks."
                            : `This ${scores.aspectName.toLowerCase()} aspect requires adjustment and conscious bridging.`}
                  </p>
                </div>
              </Card>

              <Card variant="default" padding="lg">
                <div className="text-center">
                  <div className="text-3xl mb-3">
                    <Shield className="w-8 h-8 mx-auto text-[var(--cosmic-rose)]" />
                  </div>
                  <h3 className="font-semibold mb-2">Modality</h3>
                  <Badge variant="default" className="mb-3">
                    {d1.modality.charAt(0).toUpperCase() + d1.modality.slice(1)}{" "}
                    {isSameSign
                      ? ""
                      : `+ ${d2.modality.charAt(0).toUpperCase() + d2.modality.slice(1)}`}
                  </Badge>
                  <p className="text-sm text-[var(--color-muted-fg)]">
                    {scores.modalityNote}
                  </p>
                </div>
              </Card>
            </div>
          </Container>
        </section>

        {(insight.strengths.length > 0 || insight.challenges.length > 0) && (
          <section className="py-16">
            <Container size="standard">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                {insight.strengths.length > 0 && (
                  <Card variant="default" padding="lg">
                    <h3
                      className="flex items-center gap-2 mb-5"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-h3)",
                        fontWeight: 500,
                      }}
                    >
                      <Star className="w-5 h-5 text-[var(--rose-gold)]" />
                      Strengths
                    </h3>
                    <ul className="space-y-3">
                      {insight.strengths.map((s) => (
                        <li
                          key={s}
                          className="flex items-start gap-3 text-[var(--color-fg)]"
                        >
                          <span className="text-[var(--cosmic-rose)] mt-0.5">✦</span>
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}

                {insight.challenges.length > 0 && (
                  <Card variant="default" padding="lg">
                    <h3
                      className="flex items-center gap-2 mb-5"
                      style={{
                        fontFamily: "var(--font-display)",
                        fontSize: "var(--text-h3)",
                        fontWeight: 500,
                      }}
                    >
                      <Flame className="w-5 h-5 text-[var(--crimson-love)]" />
                      Growth Areas
                    </h3>
                    <ul className="space-y-3">
                      {insight.challenges.map((c) => (
                        <li
                          key={c}
                          className="flex items-start gap-3 text-[var(--color-fg)]"
                        >
                          <span className="text-[var(--rose-gold)] mt-0.5">◇</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </div>
            </Container>
          </section>
        )}

        <section className="py-16 bg-[var(--color-bg-alt)]">
          <Container size="reading">
            <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-8">
              The essay below is a Sun-sign reading. It describes typical
              patterns for {`${d1.name} and ${d2.name}`}, not a guarantee about
              any two people. Moon, Venus, Mars, rising signs, and house overlays
              change the lived relationship. Use this page as education, then
              compare full charts if you want a personal reading.
            </p>
            <article className="prose-afl">
              <MDXRemote source={content.content} components={pairMdxComponents} />
            </article>
          </Container>
        </section>

        <section className="py-16">
          <Container size="standard">
            <h2
              className="text-center mb-10"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 500,
              }}
            >
              Planetary Rulers
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
              <Card variant="default" padding="lg" className="text-center">
                <span className="text-4xl block mb-2">{d1.symbol}</span>
                <h3 className="font-semibold">{d1.name}</h3>
                <p className="text-sm text-[var(--color-muted-fg)] mt-1">
                  Ruled by <strong>{d1.ruler}</strong> ·{" "}
                  {d1.element.charAt(0).toUpperCase() + d1.element.slice(1)} ·{" "}
                  {d1.modality.charAt(0).toUpperCase() + d1.modality.slice(1)}
                </p>
              </Card>
              <Card variant="default" padding="lg" className="text-center">
                <span className="text-4xl block mb-2">{d2.symbol}</span>
                <h3 className="font-semibold">{d2.name}</h3>
                <p className="text-sm text-[var(--color-muted-fg)] mt-1">
                  Ruled by <strong>{d2.ruler}</strong> ·{" "}
                  {d2.element.charAt(0).toUpperCase() + d2.element.slice(1)} ·{" "}
                  {d2.modality.charAt(0).toUpperCase() + d2.modality.slice(1)}
                </p>
              </Card>
            </div>
          </Container>
        </section>

        <section className="py-16 bg-[var(--color-bg-alt)]">
          <Container size="standard">
            <h2
              className="text-center mb-4"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 500,
              }}
            >
              Go Deeper
            </h2>
            <p className="text-center text-[var(--color-muted-fg)] mb-10 max-w-lg mx-auto">
              Sun sign compatibility is one layer. Use your full birth chart for
              a complete picture.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
              {[
                {
                  href: "/birth-chart-compatibility" as const,
                  label: "Birth Chart Compatibility",
                  desc: "Full natal chart comparison with scores",
                },
                {
                  href: "/synastry-chart" as const,
                  label: "Synastry Chart",
                  desc: "Every aspect and house overlay",
                },
                {
                  href: "/love-compatibility" as const,
                  label: "Quick Compatibility",
                  desc: "Pick two signs for a fast reading",
                },
                {
                  href: "/moon-sign-compatibility" as const,
                  label: "Moon Sign Match",
                  desc: "Emotional needs after the first months",
                },
                {
                  href: "/venus-sign-calculator" as const,
                  label: "Venus Sign Calculator",
                  desc: "Love style beyond the Sun",
                },
                {
                  href: "/marriage-compatibility" as const,
                  label: "Marriage Compatibility",
                  desc: "Long-term partnership indicators",
                },
              ].map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="group block p-5 rounded-xl border border-[var(--color-border)] hover:border-[var(--cosmic-rose)] transition-colors"
                >
                  <h3 className="font-semibold text-sm mb-1 group-hover:text-[var(--cosmic-rose)] transition-colors flex items-center gap-1.5">
                    {tool.label}
                    <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </h3>
                  <p className="text-xs text-[var(--color-muted-fg)]">{tool.desc}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-16">
          <Container size="standard">
            <h2
              className="text-center mb-10"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 500,
              }}
            >
              FAQ
            </h2>
            <div className="max-w-2xl mx-auto space-y-6">
              {faqs.map((faq) => (
                <Card key={faq.q} variant="default" padding="lg">
                  <h3 className="font-semibold mb-2">{faq.q}</h3>
                  <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed">
                    {faq.a}
                  </p>
                </Card>
              ))}
            </div>
          </Container>
        </section>

        <section className="py-16 bg-[var(--color-bg-alt)]">
          <Container size="standard">
            <h2
              className="text-center mb-10"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "var(--text-h2)",
                fontWeight: 500,
              }}
            >
              Explore More {d1.name} Pairings
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
              {relatedSign1.map((p) => (
                <Link
                  key={p.slug}
                  href={`/compatibility/${p.slug}` as never}
                  className="block p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--cosmic-rose)] transition-colors text-center"
                >
                  <span className="text-sm font-medium">{p.label}</span>
                </Link>
              ))}
            </div>

            {!isSameSign && (
              <>
                <h2
                  className="text-center mt-14 mb-10"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "var(--text-h2)",
                    fontWeight: 500,
                  }}
                >
                  Explore More {d2.name} Pairings
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-4xl mx-auto">
                  {relatedSign2.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/compatibility/${p.slug}` as never}
                      className="block p-4 rounded-xl border border-[var(--color-border)] hover:border-[var(--cosmic-rose)] transition-colors text-center"
                    >
                      <span className="text-sm font-medium">{p.label}</span>
                    </Link>
                  ))}
                </div>
              </>
            )}

            <div className="text-center mt-8">
              <Link
                href="/compatibility"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--cosmic-rose)] hover:underline"
              >
                View all 78 zodiac pairs
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
