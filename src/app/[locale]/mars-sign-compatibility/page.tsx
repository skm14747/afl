import { MarsSignCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { marsSignEducation } from "./education";

const MARS_SIGN_ROWS = [
  ["Aries", "Fire", "Direct pursuit; quick anger, quick repair"],
  ["Taurus", "Earth", "Slow, sensual drive; stubborn once provoked"],
  ["Gemini", "Air", "Verbal chase; argues with words"],
  ["Cancer", "Water", "Protective desire; retreats when hurt"],
  ["Leo", "Fire", "Proud pursuit; needs respect in conflict"],
  ["Virgo", "Earth", "Attentive desire; critical under stress"],
  ["Libra", "Air", "Partnership-minded; avoids open fights"],
  ["Scorpio", "Water", "Intense pursuit; remembers slights"],
  ["Sagittarius", "Fire", "Adventurous drive; blunt in argument"],
  ["Capricorn", "Earth", "Controlled desire; cold boundaries"],
  ["Aquarius", "Air", "Independent pursuit; detached in conflict"],
  ["Pisces", "Water", "Merging desire; absorbs anger and retreats"],
];

export default function MarsSignCompatibilityPage() {
  return (
    <>
      <MarsSignCompatibilityCalculator />
      <div className="max-w-3xl mx-auto px-4">
        <section>
          <h2
            className="mb-3"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h3)",
              fontWeight: 500,
            }}
          >
            Mars in the twelve signs
          </h2>
          <p className="text-sm text-[var(--color-muted-fg)] leading-relaxed mb-4">
            Mars sign describes drive, desire, and conflict style. This table is
            on the page before you calculate. The calculator then compares two
            computed Mars signs.
          </p>
          <div className="overflow-x-auto rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)]">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-[var(--color-border-subtle)]">
                  <th className="text-left py-2 px-3 text-[var(--color-muted-fg)]">Mars sign</th>
                  <th className="text-left py-2 px-3 text-[var(--color-muted-fg)]">Element</th>
                  <th className="text-left py-2 px-3 text-[var(--color-muted-fg)]">Drive and conflict</th>
                </tr>
              </thead>
              <tbody>
                {MARS_SIGN_ROWS.map((row) => (
                  <tr key={row[0]} className="border-b border-[var(--color-border-subtle)] last:border-0">
                    <td className="py-2 px-3">{row[0]}</td>
                    <td className="py-2 px-3">{row[1]}</td>
                    <td className="py-2 px-3 text-[var(--color-muted-fg)]">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
      <ToolEducationFooter content={marsSignEducation} />
    </>
  );
}
