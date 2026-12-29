import { SynastryChartCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { synastryEducation } from "./education";

const SAMPLE_ASPECTS = [
  ["Venus (A)", "Trine", "Mars (B)", "1.2°"],
  ["Moon (A)", "Conjunction", "Moon (B)", "3.4°"],
  ["Sun (A)", "Square", "Saturn (B)", "2.1°"],
  ["Mercury (A)", "Sextile", "Mercury (B)", "0.8°"],
  ["Venus (A)", "Opposition", "Venus (B)", "4.6°"],
];

export default function SynastryChartPage() {
  return (
    <>
      <SynastryChartCalculator />
      <div className="max-w-3xl mx-auto px-4 pb-4">
        <section className="mt-4">
          <h2
            className="mb-3"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h3)",
              fontWeight: 500,
            }}
          >
            Sample aspect grid
          </h2>
          <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
            This is a labelled sample, not a live chart. After you calculate, the
            real grid lists every major contact with its orb. Tighter orbs sit
            closer to exact.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2 px-3 text-[var(--color-muted-fg)]">Person A</th>
                  <th className="text-center py-2 px-3 text-[var(--color-muted-fg)]">Aspect</th>
                  <th className="text-left py-2 px-3 text-[var(--color-muted-fg)]">Person B</th>
                  <th className="text-right py-2 px-3 text-[var(--color-muted-fg)]">Orb</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ASPECTS.map((row) => (
                  <tr key={row.join("-")} className="border-b border-[var(--color-border-subtle)] last:border-0">
                    <td className="py-2 px-3">{row[0]}</td>
                    <td className="py-2 px-3 text-center">{row[1]}</td>
                    <td className="py-2 px-3">{row[2]}</td>
                    <td className="py-2 px-3 text-right text-[var(--color-muted-fg)]">{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <ToolEducationFooter content={synastryEducation} />
    </>
  );
}
