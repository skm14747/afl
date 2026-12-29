import { ZodiacLoveCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { zodiacLoveEducation } from "./education";
import {
  ZODIAC_SIGNS,
  ZODIAC_SYMBOLS,
  ZODIAC_ELEMENTS,
  ZODIAC_DATE_RANGES,
  type ZodiacSign,
} from "@/lib/astrology-data";

const SIGN_PROFILES: Record<
  ZodiacSign,
  {
    ruling: string;
    modality: string;
    loveProfile: string;
    strengths: string[];
    challenges: string[];
    bestMatches: ZodiacSign[];
  }
> = {
  Aries: { ruling: "Mars", modality: "Cardinal", loveProfile: "Passionate, direct, and fiercely loyal. Aries love with intensity and need a partner who can match their fire.", strengths: ["Passionate pursuit", "Honest and direct", "Protective and loyal"], challenges: ["Impatience", "Impulsiveness", "Competitive nature"], bestMatches: ["Leo", "Sagittarius", "Libra"] },
  Taurus: { ruling: "Venus", modality: "Fixed", loveProfile: "Sensual, devoted, and deeply committed. Taurus builds love slowly but creates an unshakeable bond.", strengths: ["Steadfast devotion", "Sensual and romantic", "Reliable partner"], challenges: ["Stubbornness", "Possessiveness", "Resistance to change"], bestMatches: ["Virgo", "Capricorn", "Cancer"] },
  Gemini: { ruling: "Mercury", modality: "Mutable", loveProfile: "Curious, witty, and endlessly engaging. Gemini brings mental stimulation and playful energy to love.", strengths: ["Brilliant communicator", "Adaptable and fun", "Intellectually stimulating"], challenges: ["Inconsistency", "Restlessness", "Difficulty with deep emotion"], bestMatches: ["Libra", "Aquarius", "Leo"] },
  Cancer: { ruling: "Moon", modality: "Cardinal", loveProfile: "Nurturing, intuitive, and deeply emotional. Cancer creates a haven of love and emotional safety.", strengths: ["Deep empathy", "Nurturing presence", "Fierce loyalty"], challenges: ["Moodiness", "Over-sensitivity", "Difficulty letting go"], bestMatches: ["Scorpio", "Pisces", "Taurus"] },
  Leo: { ruling: "Sun", modality: "Fixed", loveProfile: "Generous, warm, and theatrical in love. Leo loves grandly and makes their partner feel like the center of the universe.", strengths: ["Generous warmth", "Devoted loyalty", "Romantic flair"], challenges: ["Need for attention", "Pride", "Dramatic tendencies"], bestMatches: ["Aries", "Sagittarius", "Libra"] },
  Virgo: { ruling: "Mercury", modality: "Mutable", loveProfile: "Thoughtful, devoted, and quietly caring. Virgo shows love through attention to detail and acts of service.", strengths: ["Thoughtful devotion", "Practical support", "Quiet reliability"], challenges: ["Over-criticism", "Perfectionism", "Difficulty expressing emotion"], bestMatches: ["Taurus", "Capricorn", "Cancer"] },
  Libra: { ruling: "Venus", modality: "Cardinal", loveProfile: "Romantic, harmonious, and partnership-oriented. Libra believes love is the highest art form.", strengths: ["Natural romantic", "Fair and considerate", "Socially graceful"], challenges: ["Indecisiveness", "People-pleasing", "Avoiding conflict"], bestMatches: ["Gemini", "Aquarius", "Leo"] },
  Scorpio: { ruling: "Pluto/Mars", modality: "Fixed", loveProfile: "Intense, transformative, and utterly devoted. Scorpio loves with a depth few can match.", strengths: ["Profound depth", "Unwavering loyalty", "Transformative passion"], challenges: ["Jealousy", "Control issues", "Difficulty trusting"], bestMatches: ["Cancer", "Pisces", "Virgo"] },
  Sagittarius: { ruling: "Jupiter", modality: "Mutable", loveProfile: "Adventurous, honest, and freedom-loving. Sagittarius turns love into an epic journey.", strengths: ["Adventurous spirit", "Honest and direct", "Optimistic outlook"], challenges: ["Commitment anxiety", "Bluntness", "Restlessness"], bestMatches: ["Aries", "Leo", "Aquarius"] },
  Capricorn: { ruling: "Saturn", modality: "Cardinal", loveProfile: "Committed, traditional, and deeply reliable. Capricorn builds love that grows stronger with time.", strengths: ["Rock-solid commitment", "Long-term vision", "Quiet strength"], challenges: ["Emotional reserve", "Workaholism", "Rigidity"], bestMatches: ["Taurus", "Virgo", "Scorpio"] },
  Aquarius: { ruling: "Uranus/Saturn", modality: "Fixed", loveProfile: "Unconventional, intellectual, and fiercely independent. Aquarius reinvents love on their own terms.", strengths: ["Intellectual depth", "Respect for individuality", "Visionary thinking"], challenges: ["Emotional detachment", "Stubbornness about freedom", "Unpredictability"], bestMatches: ["Gemini", "Libra", "Sagittarius"] },
  Pisces: { ruling: "Neptune/Jupiter", modality: "Mutable", loveProfile: "Compassionate, dreamy, and boundlessly romantic. Pisces loves without limits or conditions.", strengths: ["Boundless empathy", "Creative romance", "Spiritual depth"], challenges: ["Escapism", "Boundary issues", "Idealization"], bestMatches: ["Cancer", "Scorpio", "Taurus"] },
};

export default function ZodiacLovePage() {
  return (
    <>
      <ZodiacLoveCalculator />
      <section className="max-w-4xl mx-auto px-4 mt-8">
        <h2
          className="text-center mb-10"
          style={{ fontFamily: "var(--font-display)", fontSize: "var(--text-h2)", fontWeight: 600 }}
        >
          All 12 Zodiac Love Profiles
        </h2>
        <div className="space-y-8">
          {ZODIAC_SIGNS.map((sign) => {
            const p = SIGN_PROFILES[sign];
            return (
              <article
                key={sign}
                id={sign.toLowerCase()}
                className="rounded-[var(--radius-lg)] border border-[var(--color-border-subtle)] p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <span className="text-3xl">{ZODIAC_SYMBOLS[sign]}</span>
                  <div>
                    <h2 className="text-lg font-semibold" style={{ fontFamily: "var(--font-display)" }}>
                      {sign} in Love
                    </h2>
                    <span className="text-xs text-[var(--color-muted-fg)]">
                      {ZODIAC_DATE_RANGES[sign]} · {ZODIAC_ELEMENTS[sign]} · {p.modality} · Ruled by {p.ruling}
                    </span>
                  </div>
                </div>
                <p className="text-sm leading-relaxed mb-4">{p.loveProfile}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                  <div>
                    <h3 className="font-medium text-xs uppercase tracking-wider text-[var(--champagne-gold)] mb-2">
                      Strengths
                    </h3>
                    <ul className="space-y-1 text-[var(--color-muted-fg)]">
                      {p.strengths.map((s) => (
                        <li key={s}>✦ {s}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-xs uppercase tracking-wider text-[var(--romantic-rose)] mb-2">
                      Challenges
                    </h3>
                    <ul className="space-y-1 text-[var(--color-muted-fg)]">
                      {p.challenges.map((c) => (
                        <li key={c}>✦ {c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-medium text-xs uppercase tracking-wider text-[var(--lavender-mist)] mb-2">
                      Best Matches
                    </h3>
                    <p className="text-[var(--color-muted-fg)]">{p.bestMatches.join(", ")}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      <ToolEducationFooter content={zodiacLoveEducation} />
    </>
  );
}
