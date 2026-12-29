import type { EducationalContent } from "@/components/education/EducationalSections";

export const marriageEducation: EducationalContent = {
  toolId: "marriage-compatibility",
  howItWorks: {
    paragraphs: [
      "This calculator is the Western long-term partnership reading. It builds two tropical natal charts, scores them with calculateChartCompatibility, and highlights Sun, Moon, Venus, Mars, and Saturn for both people. Saturn is the commitment planet on this page. When birth time and city are known for both charts, the 7th house — whole-sign house 7, the partnership house opposite the Ascendant — can be named for each person.",
      "The score block reports emotional bond, communication, romance, shared values, and long-term potential, plus an overall percentage. The scoring model counts major aspects among Sun through Pluto. Base score = 50 + (harmony ratio − 0.5) × 60. A harmonious Venus–Mars contact adds 10 to romance. Harmonious Moon, Mercury, and Sun contacts add 3 each to emotional, communication, and values. Long-term averages the emotional and values bonuses. The aspect list shows the tightest contacts with orbs. Venus-in-sign paragraphs describe how each person expresses affection. A synastry report can follow for the fuller narrative.",
      "This is not Kundli Matching. Indian marriage matching uses the Lahiri sidereal zodiac, Moon nakshatras, Ashtakoota gunas, Mangal Dosha, and related poruthams. If that is the tradition you need, open Kundli Matching. This page stays with Western Saturn, the 7th house, and synastry.",
      "Without birth time, planets default to noon, houses are omitted, and the 7th house cannot be named. Saturn’s sign is still usually reliable from the date. The form accepts optional time and city so the partnership house can appear when the data exists. Time without city is not enough for houses.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Saturn contacts",
        body: "Saturn describes duty, time, and the willingness to stay when the feeling dips. Harmonious Saturn contacts often feel like reliability. Hard Saturn contacts can feel like tests or restriction. The planet strip shows both Saturn signs. The page also prints both Saturn degrees under the strip.",
      },
      {
        heading: "The 7th house",
        body: "In Western charts the 7th house is partnership. Its sign is the Descendant, opposite the Rising sign. This page can only name it when both Ascendants are known. Rising Sign Compatibility is the dedicated Ascendant tool and will not run without time and city.",
      },
      {
        heading: "Moon and Venus",
        body: "Moon contacts describe daily emotional safety. Venus describes shared pleasure and affection style. A marriage reading that ignored either would miss the lived texture of the bond. Venus-in-sign paragraphs on the result come from the Venus interpretations table.",
      },
      {
        heading: "Long-term score",
        body: "The long-term figure is part of the synastry model: base score plus half the emotional bonus and half the values bonus. It is not a forecast of a wedding date. For dated weather over the next year, use Relationship Forecast.",
      },
      {
        heading: "When to switch to kundli",
        body: "If the question is guna milan, manglik status, or a pandit’s matching checklist, this Western page is the wrong instrument. Use Kundli Matching, which applies Lahiri and the 36-point Ashtakoota system.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Western marriage astrology traditionally watches the 7th house, Venus, the Moon, and Saturn. The 7th is the house of the other. Venus is affection. The Moon is the home feeling. Saturn is the vow that has to survive ordinary years.",
      "This calculator uses synastry: two charts compared. Composite Chart is a different technique that midpoints the two charts into one relationship chart. Forecast transits the composite. Use those pages for those jobs.",
      "Vedic matching is a complete parallel system. Mixing a Western percentage with a guna score without saying so would confuse both traditions. The intro on this page links Kundli Matching for that reason.",
      "Charts describe patterns. They do not replace consent, safety, or legal advice. A high Saturn reading is not a reason to stay in a harmful relationship. A low score is not a reason to leave a good one.",
    ],
  },
  extraSections: [
    {
      title: "What the Western score actually counts",
      table: {
        caption: "calculateChartCompatibility bonuses used on this page.",
        headers: ["Dimension", "How it moves"],
        rows: [
          ["Base for every dimension", "50 + (harmonious aspects / total aspects − 0.5) × 60"],
          ["Romance", "Base + 10 if any harmonious Venus–Mars cross-aspect"],
          ["Emotional", "Base + 3 per harmonious Moon contact"],
          ["Communication", "Base + 3 per harmonious Mercury contact"],
          ["Values", "Base + 3 per harmonious Sun contact"],
          ["Long-term", "Base + (emotional bonus + values bonus) / 2"],
          ["Overall", "Base + (romance + emotional + communication bonuses) / 3"],
        ],
      },
    },
    {
      title: "Saturn, the 7th house, and kundli",
      paragraphs: [
        "After calculation the page prints both Saturn signs and degrees. When both charts have houses, it also names each person’s 7th house, the whole-sign partnership house opposite the Ascendant. Without time and city, the 7th house cannot be named. Saturn signs still appear.",
        "If your question is guna milan or manglik status, leave this Western page and open Kundli Matching. The intro on the calculator links that tool for Indian marriage intent.",
        "A marriage reading is not a wedding date. Relationship Forecast is the page for dated Venus, Mars, Jupiter, and Saturn windows to the composite chart.",
      ],
    },
  ],
};
