"use client";

import React, { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import { BirthDetailsForm } from "@/components/calculators/BirthDetailsForm";
import { ResultsSection, FAQSection, RelatedTools } from "@/components/calculators/ResultsSection";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ChartWheel } from "@/components/astrology/ChartWheel";
import { Link } from "@/i18n/navigation";
import {
  birthDetailsToDate,
  calculateNatalChart,
  type BirthDetails,
  type NatalChart,
  type PlanetPosition,
} from "@/lib/astro-engine";
import {
  NAKSHATRAS,
  nakshatraIndex,
  nakshatraPada,
  navamsaSign,
  siderealLongitude,
  signFromLongitude,
  vimshottariDashas,
  type Nakshatra,
} from "@/lib/chart-math";
import { ashtakoota, mangalDosha, tenPorutham } from "@/lib/guna";
import type { ZodiacSign } from "@/lib/astrology-data";
import { fillTemplate, type KundliCopy } from "./copy";
import {
  hiDashaLord,
  hiKootaName,
  hiNote,
  hiPoruthamName,
  hiSign,
  hiStar,
} from "./hi-display";

interface SiderealPerson {
  moonSign: ZodiacSign;
  marsSign: ZodiacSign;
  lagna?: ZodiacSign;
  star: Nakshatra;
  pada: number;
  chart: NatalChart;
  dasha: ReturnType<typeof vimshottariDashas>;
  navamsaMoon: ZodiacSign;
}

function siderealPerson(details: BirthDetails): SiderealPerson {
  const chart = calculateNatalChart(details);
  const when = birthDetailsToDate(details);
  const moonLon = siderealLongitude(chart.moon.longitude, when);
  const marsLon = siderealLongitude(chart.mars.longitude, when);
  const star = NAKSHATRAS[nakshatraIndex(moonLon)];
  let lagna: ZodiacSign | undefined;
  if (chart.ascendant) {
    lagna = signFromLongitude(siderealLongitude(chart.ascendant.longitude, when)).sign;
  }
  return {
    moonSign: signFromLongitude(moonLon).sign,
    marsSign: signFromLongitude(marsLon).sign,
    lagna,
    star,
    pada: nakshatraPada(moonLon),
    chart,
    dasha: vimshottariDashas(moonLon, when),
    navamsaMoon: navamsaSign(moonLon),
  };
}

function siderealWheel(chart: NatalChart, when: Date): NatalChart {
  const shift = (body: PlanetPosition): PlanetPosition => {
    const longitude = siderealLongitude(body.longitude, when);
    return { ...body, longitude, ...signFromLongitude(longitude) };
  };
  return {
    ...chart,
    sun: shift(chart.sun),
    moon: shift(chart.moon),
    mercury: shift(chart.mercury),
    venus: shift(chart.venus),
    mars: shift(chart.mars),
    jupiter: shift(chart.jupiter),
    saturn: shift(chart.saturn),
    uranus: shift(chart.uranus),
    neptune: shift(chart.neptune),
    pluto: shift(chart.pluto),
    ascendant: chart.ascendant ? shift(chart.ascendant) : undefined,
    northNode: chart.northNode ? shift(chart.northNode) : undefined,
  };
}

export function KundliMatchingCalculator({
  copy,
  locale,
}: {
  copy: KundliCopy;
  locale: string;
}) {
  const hi = locale === "hi";
  const [bride, setBride] = useState<Partial<BirthDetails>>({});
  const [groom, setGroom] = useState<Partial<BirthDetails>>({});
  const [result, setResult] = useState<{ bride: SiderealPerson; groom: SiderealPerson; brideWhen: Date; groomWhen: Date } | null>(null);
  const [errors, setErrors] = useState<{ a: Record<string, string>; b: Record<string, string> }>({ a: {}, b: {} });

  const handleCalculate = () => {
    const errA: Record<string, string> = {};
    const errB: Record<string, string> = {};
    if (!bride.date) errA.date = copy.required;
    if (!groom.date) errB.date = copy.required;
    if (Object.keys(errA).length || Object.keys(errB).length) {
      setErrors({ a: errA, b: errB });
      return;
    }
    setErrors({ a: {}, b: {} });
    const brideDetails = bride as BirthDetails;
    const groomDetails = groom as BirthDetails;
    setResult({
      bride: siderealPerson(brideDetails),
      groom: siderealPerson(groomDetails),
      brideWhen: birthDetailsToDate(brideDetails),
      groomWhen: birthDetailsToDate(groomDetails),
    });
  };

  const guna = result
    ? ashtakoota(result.bride.moonSign, result.bride.star, result.groom.moonSign, result.groom.star)
    : null;
  const brideMangal = result ? mangalDosha(result.bride.marsSign, result.bride.lagna) : null;
  const groomMangal = result ? mangalDosha(result.groom.marsSign, result.groom.lagna) : null;
  const porutham = result
    ? tenPorutham(result.bride.moonSign, result.bride.star, result.groom.moonSign, result.groom.star)
    : null;
  const bothManglik = Boolean(brideMangal?.manglik && groomMangal?.manglik && !brideMangal.cancelled && !groomMangal.cancelled);

  const nadiKoota = guna?.kootas.find((k) => k.name === "Nadi");
  const bhakootKoota = guna?.kootas.find((k) => k.name === "Bhakoot");
  const nadiActive = nadiKoota ? nadiKoota.points === 0 : false;
  const nadiCancelled = nadiKoota ? nadiKoota.points === 8 && nadiKoota.note.includes("cancelled") : false;
  const bhakootActive = bhakootKoota ? bhakootKoota.points === 0 : false;
  const bhakootCancelled = bhakootKoota ? bhakootKoota.points === 7 && bhakootKoota.note.includes("cancelled") : false;
  const brideMangalActive = brideMangal?.manglik && !brideMangal.cancelled;
  const groomMangalActive = groomMangal?.manglik && !groomMangal.cancelled;
  const mangalActive = Boolean(brideMangalActive || groomMangalActive) && !bothManglik;
  const mangalCancelled = Boolean(
    (brideMangal?.cancelled || groomMangal?.cancelled || bothManglik) &&
    (brideMangal?.manglik || groomMangal?.manglik),
  );

  const faqs = [
    { question: copy.faq1q, answer: copy.faq1a },
    { question: copy.faq2q, answer: copy.faq2a },
    { question: copy.faq3q, answer: copy.faq3a },
    { question: copy.faq4q, answer: copy.faq4a },
    { question: copy.faq5q, answer: copy.faq5a },
    { question: copy.faq6q, answer: copy.faq6a },
    { question: copy.faq7q, answer: copy.faq7a },
    { question: copy.faq8q, answer: copy.faq8a },
  ];

  const related = [
    { title: copy.relatedMarriage, description: copy.relatedMarriageDesc, href: "/marriage-compatibility" },
    { title: copy.relatedComposite, description: copy.relatedCompositeDesc, href: "/composite-chart" },
  ];

  const displayNote = (note: string) => (hi ? hiNote(note) : note);
  const formLabels = {
    dateLabel: copy.dateLabel,
    timeLabel: copy.timeLabel,
    timeHintOptional: copy.timeHintOptional,
    timeHintRequired: copy.timeHintRequired,
    missingTimeNoteLabel: copy.missingTimeNoteLabel,
    missingTimeNote: copy.missingTimeNote,
    placeLabel: copy.placeLabel,
    placePlaceholder: copy.placePlaceholder,
    placeEmptyLabel: copy.placeEmptyLabel,
  };

  return (
    <CalculatorShell
      title={copy.title}
      subtitle={copy.subtitle}
      description={copy.description}
      icon={<span className="text-[var(--champagne-gold)] text-xl">☽</span>}
      showFooter={false}
    >
      <p className="max-w-2xl mx-auto text-center text-sm text-[var(--color-muted-fg)] mb-8">
        {copy.intro}
      </p>
      <div className="max-w-3xl mx-auto">
        <Card variant="default" padding="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <BirthDetailsForm label={copy.bride} value={bride} onChange={setBride} showTime showLocation errors={errors.a} {...formLabels} placeInputId="bride-city" />
            <BirthDetailsForm label={copy.groom} value={groom} onChange={setGroom} showTime showLocation errors={errors.b} {...formLabels} placeInputId="groom-city" />
          </div>
          <div className="flex justify-center mt-8">
            <Button variant="secondary" size="lg" onClick={handleCalculate}>{copy.calculate}</Button>
          </div>
        </Card>
      </div>

      {result && guna && porutham && brideMangal && groomMangal && (
        <ResultsSection title={copy.resultsTitle}>
          <p className="text-center text-sm mb-6">
            {fillTemplate(copy.gunaLine, {
              total: guna.total,
              max: guna.max,
              passed: porutham.filter((row) => row.pass).length,
            })}
            {bothManglik ? copy.bothManglik : ""}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-8">
            <ChartWheel
              chart={siderealWheel(result.bride.chart, result.brideWhen)}
              caption={`${copy.bride} · ${hi ? hiStar(result.bride.star) : result.bride.star} pada ${result.bride.pada}`}
            />
            <ChartWheel
              chart={siderealWheel(result.groom.chart, result.groomWhen)}
              caption={`${copy.groom} · ${hi ? hiStar(result.groom.star) : result.groom.star} pada ${result.groom.pada}`}
            />
          </div>
          <div className="max-w-3xl mx-auto overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2">{copy.koota}</th>
                  <th className="text-right py-2">{copy.points}</th>
                  <th className="text-left py-2 pl-4">{copy.note}</th>
                </tr>
              </thead>
              <tbody>
                {guna.kootas.map((koota) => (
                  <tr key={koota.name} className="border-b border-[var(--color-border-subtle)]">
                    <td className="py-2">{hi ? hiKootaName(koota.name) : koota.name}</td>
                    <td className="py-2 text-right">{koota.points} / {koota.max}</td>
                    <td className="py-2 pl-4 text-[var(--color-muted-fg)]">{displayNote(koota.note)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mt-8">
            <Card variant="default" padding="md">
              <h3 className="font-medium mb-2">{copy.brideMangal}</h3>
              <p className="text-sm text-[var(--color-muted-fg)]">{displayNote(brideMangal.note)}</p>
            </Card>
            <Card variant="default" padding="md">
              <h3 className="font-medium mb-2">{copy.groomMangal}</h3>
              <p className="text-sm text-[var(--color-muted-fg)]">{displayNote(groomMangal.note)}</p>
            </Card>
          </div>
          <div className="max-w-3xl mx-auto mt-8">
            <h3 className="mb-3" style={{ fontFamily: "var(--font-display)" }}>{copy.doshaStatus}</h3>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2">{copy.dosha}</th>
                  <th className="text-left py-2">{copy.status}</th>
                  <th className="text-left py-2 pl-4">{copy.detail}</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <td className="py-2">{hi ? "नाड़ी" : "Nadi"}</td>
                  <td className="py-2">
                    {nadiActive && !nadiCancelled ? (
                      <span className="text-[var(--cosmic-rose)] font-medium">{copy.active}</span>
                    ) : nadiCancelled ? (
                      <span className="text-[var(--champagne-gold)] font-medium">{copy.cancelled}</span>
                    ) : (
                      <span className="text-[var(--color-muted-fg)]">{copy.notPresent}</span>
                    )}
                  </td>
                  <td className="py-2 pl-4 text-[var(--color-muted-fg)]">{nadiKoota ? displayNote(nadiKoota.note) : ""}</td>
                </tr>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <td className="py-2">{hi ? "भकूट" : "Bhakoot"}</td>
                  <td className="py-2">
                    {bhakootActive ? (
                      <span className="text-[var(--cosmic-rose)] font-medium">{copy.active}</span>
                    ) : bhakootCancelled ? (
                      <span className="text-[var(--champagne-gold)] font-medium">{copy.cancelled}</span>
                    ) : (
                      <span className="text-[var(--color-muted-fg)]">{copy.notPresent}</span>
                    )}
                  </td>
                  <td className="py-2 pl-4 text-[var(--color-muted-fg)]">{bhakootKoota ? displayNote(bhakootKoota.note) : ""}</td>
                </tr>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <td className="py-2">{hi ? "मंगल" : "Mangal"}</td>
                  <td className="py-2">
                    {mangalActive ? (
                      <span className="text-[var(--cosmic-rose)] font-medium">{copy.active}</span>
                    ) : mangalCancelled ? (
                      <span className="text-[var(--champagne-gold)] font-medium">{copy.cancelled}</span>
                    ) : (brideMangal?.manglik || groomMangal?.manglik) ? (
                      <span className="text-[var(--color-muted-fg)]">{copy.notPresentHouse}</span>
                    ) : (
                      <span className="text-[var(--color-muted-fg)]">{copy.notPresent}</span>
                    )}
                  </td>
                  <td className="py-2 pl-4 text-[var(--color-muted-fg)]">
                    {bothManglik
                      ? (hi ? "दोनों कुंडलियों में मंगल दोष है — मिलान के लिए निवारण।" : "Both charts carry Mangal dosha — cancels for the match.")
                      : brideMangal?.manglik && groomMangal?.manglik
                        ? (hi ? "दोनों के मंगल भाव में मंगल हैं।" : "Both have Mars in a Mangal house.")
                        : brideMangal?.manglik
                          ? `${copy.bride}: ${displayNote(brideMangal.note)}`
                          : groomMangal?.manglik
                            ? `${copy.groom}: ${displayNote(groomMangal.note)}`
                            : (hi ? "किसी कुंडली में मंगल दोष नहीं है।" : "Neither chart has Mangal dosha.")}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="max-w-3xl mx-auto mt-8 p-5 rounded-lg bg-[var(--color-surface-raised)]">
            <h3 className="mb-2" style={{ fontFamily: "var(--font-display)" }}>{copy.loveTitle}</h3>
            <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed">
              {guna.total >= 25 ? copy.loveHigh : guna.total >= 18 ? copy.loveMid : copy.loveLow}
              {nadiActive && !nadiCancelled ? copy.loveNadi : ""}
              {bhakootActive ? copy.loveBhakoot : ""}
              {mangalActive ? copy.loveMangal : ""}
            </p>
          </div>

          <div className="max-w-3xl mx-auto mt-8">
            <h3 className="mb-3" style={{ fontFamily: "var(--font-display)" }}>{copy.poruthamTitle}</h3>
            <ul className="text-sm space-y-1">
              {porutham.map((row) => (
                <li key={row.name}>
                  {row.pass ? copy.pass : copy.fail} — {hi ? hiPoruthamName(row.name) : row.name}. {displayNote(row.note)}
                </li>
              ))}
            </ul>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto mt-8">
            <Card variant="default" padding="md">
              <h3 className="font-medium mb-2">{copy.bride} {copy.navamsaMoon}: {hi ? hiSign(result.bride.navamsaMoon) : result.bride.navamsaMoon}</h3>
              <h3 className="font-medium mb-2">{copy.vimshottari}</h3>
              <ul className="text-sm space-y-1">
                {result.bride.dasha.map((period) => (
                  <li key={period.lord}>{hi ? hiDashaLord(period.lord) : period.lord} · {period.years} {copy.years} · {period.start}{hi ? " से " : " to "}{period.end}</li>
                ))}
              </ul>
            </Card>
            <Card variant="default" padding="md">
              <h3 className="font-medium mb-2">{copy.groom} {copy.navamsaMoon}: {hi ? hiSign(result.groom.navamsaMoon) : result.groom.navamsaMoon}</h3>
              <h3 className="font-medium mb-2">{copy.vimshottari}</h3>
              <ul className="text-sm space-y-1">
                {result.groom.dasha.map((period) => (
                  <li key={period.lord}>{hi ? hiDashaLord(period.lord) : period.lord} · {period.years} {copy.years} · {period.start}{hi ? " से " : " to "}{period.end}</li>
                ))}
              </ul>
            </Card>
          </div>
        </ResultsSection>
      )}

      {hi ? (
        <>
          <LocaleFaq title={copy.faqTitle} items={faqs} />
          <LocaleRelated title={copy.relatedTitle} tools={related} />
        </>
      ) : (
        <>
          <FAQSection items={faqs} />
          <RelatedTools tools={related} />
        </>
      )}
    </CalculatorShell>
  );
}

function LocaleFaq({
  title,
  items,
}: {
  title: string;
  items: { question: string; answer: string }[];
}) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <section className="mt-12 pt-10 border-t border-[var(--color-border-subtle)]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <h3 className="text-center mb-8" style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}>
        {title}
      </h3>
      <div className="max-w-2xl mx-auto space-y-6">
        {items.map((item) => (
          <div key={item.question}>
            <h4 className="font-medium mb-2 text-sm">{item.question}</h4>
            <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed">{item.answer}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function LocaleRelated({
  title,
  tools,
}: {
  title: string;
  tools: { title: string; description: string; href: string }[];
}) {
  return (
    <section className="mt-12 pt-10 border-t border-[var(--color-border-subtle)]">
      <h3 className="text-center mb-6" style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h3)", fontWeight: 500 }}>
        {title}
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href as "/marriage-compatibility" | "/composite-chart"}
            className="block p-5 rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] hover:border-[var(--cosmic-rose)]/40 hover:shadow-[var(--shadow-md)] transition-all group"
          >
            <h4 className="font-medium mb-1 group-hover:text-[var(--crimson-love)] transition-colors">{tool.title}</h4>
            <p className="text-sm text-[var(--color-muted-fg)]">{tool.description}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
