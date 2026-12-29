"use client";

import React, { useState } from "react";
import { CalculatorShell } from "@/components/calculators/CalculatorShell";
import {
  ResultsSection,
  RelatedTools,
  FAQSection,
  ShareResult,
} from "@/components/calculators/ResultsSection";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { wetonFromDate, jodohFromNeptu, type WetonDay, type JodohResult } from "@/lib/weton";
import { Heart, Moon } from "lucide-react";
import { fillTemplate, localizeJodohDescription, type WetonCopy } from "./copy";

export function WetonJodohCalculator({
  copy,
  locale,
}: {
  copy: WetonCopy;
  locale: string;
}) {
  const localized = locale === "id";
  const [dateA, setDateA] = useState("");
  const [dateB, setDateB] = useState("");
  const [result, setResult] = useState<{
    wetonA: WetonDay;
    wetonB: WetonDay;
    jodoh: JodohResult;
    total: number;
  } | null>(null);
  const [error, setError] = useState("");

  const handleCalculate = () => {
    if (!dateA || !dateB) {
      setError(copy.needDates);
      return;
    }
    setError("");
    const dA = new Date(dateA + "T00:00:00Z");
    const dB = new Date(dateB + "T00:00:00Z");
    if (isNaN(dA.getTime()) || isNaN(dB.getTime())) {
      setError(copy.invalidDate);
      return;
    }
    const wetonA = wetonFromDate(dA);
    const wetonB = wetonFromDate(dB);
    const total = wetonA.neptu + wetonB.neptu;
    const jodoh = jodohFromNeptu(wetonA.neptu, wetonB.neptu);
    setResult({ wetonA, wetonB, jodoh, total });
  };

  const faqs = [
    { question: copy.faq1q, answer: copy.faq1a },
    { question: copy.faq2q, answer: copy.faq2a },
    { question: copy.faq3q, answer: copy.faq3a },
    { question: copy.faq4q, answer: copy.faq4a },
    { question: copy.faq5q, answer: copy.faq5a },
    { question: copy.faq6q, answer: copy.faq6a },
  ];

  const related = [
    { title: copy.relatedLove, description: copy.relatedLoveDesc, href: "/love-compatibility" },
    { title: copy.relatedKundli, description: copy.relatedKundliDesc, href: "/kundli-matching" },
  ];

  return (
    <CalculatorShell
      title={copy.title}
      subtitle={copy.subtitle}
      description={copy.description}
      icon={<Moon className="w-8 h-8 text-[var(--champagne-gold)]" />}
      showFooter={false}
    >
      <div className="max-w-2xl mx-auto text-center mb-10">
        <p className="text-[var(--color-muted-fg)] leading-relaxed">{copy.intro}</p>
        <p className="text-xs text-[var(--color-muted-fg)] mt-3">{copy.disclaimer}</p>
      </div>

      <div className="max-w-md mx-auto">
        <Card variant="default" padding="lg">
          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">{copy.personA}</label>
              <input
                type="date"
                value={dateA}
                onChange={(e) => setDateA(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-[var(--color-border)] bg-[var(--color-input-bg)] text-[var(--color-fg)] text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">{copy.personB}</label>
              <input
                type="date"
                value={dateB}
                onChange={(e) => setDateB(e.target.value)}
                className="w-full px-3 py-2 rounded-md border border-[var(--color-border)] bg-[var(--color-input-bg)] text-[var(--color-fg)] text-sm"
              />
            </div>
            {error && <p className="text-sm text-[var(--cosmic-rose)]">{error}</p>}
            <div className="flex justify-center">
              <Button variant="primary" size="lg" onClick={handleCalculate} icon={<Heart className="w-4 h-4" />}>
                {copy.calculate}
              </Button>
            </div>
          </div>
        </Card>
      </div>

      {result && (
        <ResultsSection title={copy.resultsTitle}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8">
            <Card variant="default" padding="md">
              <p className="font-semibold mb-1 text-sm">{copy.personAShort}</p>
              <p className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
                {result.wetonA.hari} {result.wetonA.pasaran}
              </p>
              <p className="text-sm text-[var(--color-muted-fg)]">{copy.neptu}: {result.wetonA.neptu}</p>
            </Card>
            <Card variant="default" padding="md">
              <p className="font-semibold mb-1 text-sm">{copy.personBShort}</p>
              <p className="text-lg" style={{ fontFamily: "var(--font-display)" }}>
                {result.wetonB.hari} {result.wetonB.pasaran}
              </p>
              <p className="text-sm text-[var(--color-muted-fg)]">{copy.neptu}: {result.wetonB.neptu}</p>
            </Card>
          </div>

          <div className="max-w-xl mx-auto text-center mb-6">
            <p className="text-sm text-[var(--color-muted-fg)] mb-2">
              {fillTemplate(copy.totalRemainder, { total: result.total, remainder: result.total % 8 })}
            </p>
            <div
              className="text-3xl font-bold text-[var(--champagne-gold)]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {result.jodoh.label}
            </div>
            <p className="text-sm text-[var(--color-fg)] mt-2 leading-relaxed">
              {localizeJodohDescription(result.jodoh.description, locale)}
            </p>
          </div>

          <ShareResult
            title={copy.shareTitle}
            text={`${result.jodoh.label} — ${result.wetonA.hari} ${result.wetonA.pasaran} and ${result.wetonB.hari} ${result.wetonB.pasaran}`}
          />
        </ResultsSection>
      )}

      {localized ? (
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
            href={tool.href as "/love-compatibility" | "/kundli-matching"}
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
