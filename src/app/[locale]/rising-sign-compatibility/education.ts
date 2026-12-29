import type { EducationalContent } from "@/components/education/EducationalSections";

export const risingSignEducation: EducationalContent = {
  toolId: "rising-sign-compatibility",
  howItWorks: {
    paragraphs: [
      "The Rising sign, or Ascendant, is the tropical zodiac degree on the eastern horizon at birth. This calculator refuses to run without a birth time and a birth city for both people. The Ascendant changes sign about every two hours, and the degree changes continuously, so a missing clock time or a missing location makes the result fiction. The form sets requireTime and requireLocation. If the engine still cannot produce an Ascendant, the result is not shown.",
      "When the form is complete, the engine computes each Ascendant from local sidereal time, latitude, and longitude. Result cards show the Rising sign and the Ascendant degree. The Descendant is the opposite sign, printed as the partnership sign. Whole-sign house wheels are drawn from each Ascendant.",
      "Compatibility between the two Rising signs uses getSignCompatibilityScore, the same sign-distance model as Love Compatibility: aspect lookup plus a +5 same-element or +3 complementary-element bonus. The summary sentence is the sign-aspect summary. First-impression copy uses a 70 / 50 cut on that overall score. Partnership notes mention whether one person’s Descendant matches the other’s Ascendant.",
      "This is not a noon-default tool. Other calculators on the site may estimate planets at noon when time is unknown. Rising Sign Compatibility will not. If you do not have birth times, use Moon Sign Compatibility or a planet-sign tool instead.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Ascendant degree",
        body: "The degree shows where in the sign the horizon sat. 1° Libra Rising and 29° Libra Rising are both Libra Rising, but they are almost an hour of clock time apart. The result cards print the degree. The score itself uses the Rising signs, not the degrees.",
      },
      {
        heading: "First impressions",
        body: "The Ascendant colours manner, pace, and the face you show strangers. If the overall Rising score is 70 or higher, the first-impression line talks about immediate comfort. 50–69 talks about intriguing contrast. Below 50 talks about a dynamic that takes time.",
      },
      {
        heading: "Descendant",
        body: "The Descendant is the 7th-house sign, six signs from the Ascendant. Traditional astrology reads it as the qualities sought in a partner. If your Descendant matches your partner’s Ascendant, they may look like the partner you already imagine. That check is a sign match, not a degree aspect.",
      },
      {
        heading: "Why city is required",
        body: "The horizon depends on latitude and longitude. The same clock time in Lisbon and in Kyiv produces different Ascendants. City supplies those coordinates and the time zone used to convert local birth time.",
      },
      {
        heading: "Limits",
        body: "Rising-sign compatibility is one layer. It does not replace Moon, Venus, or Saturn contacts. The overall number is a Rising-sign model, not a full synastry score. Use Synastry Chart when you want the full grid.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "The Ascendant starts the house system. Whole-sign houses on this site count the Rising sign as the first house, the next sign as the second, and so on. The 7th house is always the opposite sign from the Ascendant.",
      "Because the Earth turns, the Ascendant moves through the whole zodiac in about a day. That is why a rounded birth time — “around 8” — can be the wrong Rising sign. Prefer the time on a birth certificate.",
      "Tropical Ascendants are used here. A sidereal lagna for Vedic work belongs to Kundli Matching, which applies Lahiri. Do not mix the two degrees.",
      "Rising sign compatibility describes presentation and partnership style. It is not a marriage score. Marriage Compatibility and Kundli Matching exist for longer-term questions in their respective traditions.",
    ],
  },
  extraSections: [
    {
      title: "Required inputs",
      paragraphs: [
        "Both people need a date, a clock time, and a city. The form blocks calculation if any of those is missing. That is deliberate. A guessed Rising sign would mis-state first impressions and the Descendant.",
        "Result cards print the Ascendant degree as well as the sign. If a birth time is only approximate, treat a degree near 0° or 29° as a possible sign change and confirm the clock time before you trust the Rising sign.",
      ],
    },
    {
      title: "Score rules reused from Love Compatibility",
      paragraphs: [
        "The two Rising signs are scored with the same lookup as Sun-sign Love Compatibility. Trine starts at 88 overall. Square starts at 52. Opposition starts at 72. Same element adds 5. Fire–Air or Earth–Water adds 3. The compatibility hub’s 40/60 blend is not used here.",
        "Each result card shows Rising sign, Ascendant degree, and Descendant. The wheels use whole-sign houses counted from that Ascendant. If one person’s Descendant matches the other’s Rising sign, the partnership note calls that out.",
      ],
    },
  ],
};
