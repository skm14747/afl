import {
  BookOpen,
  Lightbulb,
  Stars,
} from "lucide-react";
import type { EducationalContent } from "@/components/education/EducationalSections";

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

/** Server-rendered education without English related-post chrome. */
export function LocaleEducation({ content }: { content: EducationalContent }) {
  return (
    <div className="mt-16 max-w-3xl mx-auto space-y-16">
      <section>
        <SectionHeading icon={<Lightbulb className="w-4 h-4 text-[var(--champagne-gold)]" />}>
          {content.howItWorks.title ?? "How It Works"}
        </SectionHeading>
        <div className="space-y-4">
          {content.howItWorks.paragraphs.map((p) => (
            <p key={p} className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              {p}
            </p>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading icon={<Stars className="w-4 h-4 text-[var(--cosmic-rose)]" />}>
          {content.whatThisTellsYou.title ?? "What This Tells You"}
        </SectionHeading>
        <div className="space-y-5">
          {content.whatThisTellsYou.points.map((point) => (
            <div key={point.heading}>
              <h3 className="font-medium text-[0.95rem] mb-1">{point.heading}</h3>
              <p className="text-[var(--color-muted-fg)] leading-[1.7] text-[0.9rem]">{point.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <SectionHeading icon={<BookOpen className="w-4 h-4 text-[var(--champagne-gold)]" />}>
          {content.astrologyBehindIt.title ?? "The Astrology Behind It"}
        </SectionHeading>
        <div className="space-y-4">
          {content.astrologyBehindIt.paragraphs.map((p) => (
            <p key={p} className="text-[var(--color-muted-fg)] leading-[1.8] text-[0.95rem]">
              {p}
            </p>
          ))}
        </div>
      </section>
    </div>
  );
}
