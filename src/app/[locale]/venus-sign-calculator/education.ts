import type { EducationalContent } from "@/components/education/EducationalSections";

export const venusSignEducation: EducationalContent = {
  toolId: "venus-sign-calculator",
  howItWorks: {
    paragraphs: [
      "This calculator finds Venus’s tropical ecliptic longitude on your birth date with the astronomy-engine ephemeris, then maps that longitude into a zodiac sign and a degree inside the sign. If you enter a birth time, Venus is computed for that clock time. If you leave time blank, the engine’s natal helper uses noon as the default instant, and this page also computes Venus at 00:00 and at 23:59 on the same date.",
      "When the 00:00 and 23:59 positions fall in different signs, the result is flagged as a sign change during the day. Venus usually moves about a degree per day, so most dates keep the same sign. The flag exists for the rare birthday that sits on a cusp. Degree within the sign and retrograde status are always printed on the result card.",
      "Retrograde is determined by comparing Venus’s longitude a day before and a day after the computed instant. If the longitude is decreasing, the planet is marked retrograde. The interpretation then notes that Venusian themes may be more internalized. The love-style, attraction, relationship, expression, and needs paragraphs come from the Venus-in-sign copy stored with the engine.",
      "Birth city is not required. Venus’s sign does not depend on the horizon the way the Ascendant does. Everything runs in your browser. No birth data is sent to a server.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Love style",
        body: "Venus describes how you show affection. Leo and Sagittarius Venuses tend toward visible warmth. Capricorn and Virgo Venuses tend toward reserved, practical care. The sign is the filter, not a diagnosis of your whole personality.",
      },
      {
        heading: "What you find attractive",
        body: "Venus rules aesthetic preference. Scorpio Venus often wants intensity. Gemini Venus often wants conversation. Taurus Venus often wants steadiness and the senses. The result card quotes the attraction line for your computed sign.",
      },
      {
        heading: "Degree and retrograde",
        body: "The degree tells you how far Venus has travelled through the sign. A planet at 0° has just entered. A planet at 29° is about to leave. Retrograde Venus is still in that sign, but traditional interpretation treats the expression as more private or revisiting.",
      },
      {
        heading: "Unknown-time cusp flag",
        body: "If time is unknown and Venus changes signs between midnight and 23:59, do not treat the noon sign as certain. Add a birth time, or treat both candidate signs as possible until you can confirm the clock time.",
      },
      {
        heading: "Next tools",
        body: "Venus alone is a one-person profile. Pair it with Mars Sign Compatibility for desire style, Love Language for giving versus receiving, or Synastry Chart when you have a second birth date.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Venus is one of the two traditional benefics, with Jupiter. It governs pleasure, beauty, art, money, and romantic preference. In a natal chart, sign, house, and aspects all matter. This calculator reports sign, degree, and motion. It does not compute the Venus house, because that needs birth time and a city.",
      "Venus never strays more than about 48° from the Sun. Your Venus sign is therefore the same as your Sun sign or one of the neighbouring signs, and occasionally two signs away. An Aries Sun can have Venus in Pisces, Aries, Taurus, and occasionally Aquarius or Gemini. That is why Sun-sign love stereotypes often miss people whose Venus sits next door.",
      "Tropical longitude is measured from the March equinox. This tool does not apply the Lahiri ayanamsa. Vedic Venus would sit roughly 24° earlier in the sidereal zodiac. For Indian marriage matching, use Kundli Matching rather than this Western Venus card.",
      "When time is unknown, noon is a conventional default used across this site. The extra 00:00 and 23:59 Venus checks are specific to this page, because a cusp change is the one Venus error a missing clock time can still cause. Those midnight checks use UTC on the civil date you entered.",
    ],
  },
  extraSections: [
    {
      title: "What is computed when time is missing",
      table: {
        caption: "Venus Sign Calculator time rules.",
        headers: ["Input", "Instant used", "What you see"],
        rows: [
          ["Date + time", "That clock time (UTC unless a zone is supplied)", "Sign, degree, retrograde"],
          ["Date only", "Noon default, plus 00:00 and 23:59 checks", "Sign, degree, retrograde, cusp flag if signs differ"],
          ["City", "Not used", "Venus sign does not need a horizon"],
        ],
      },
    },
    {
      title: "Degree, retrograde, and what this page omits",
      paragraphs: [
        "The result card prints Venus’s degree inside the sign and a retrograde badge when Venus was moving backward. Those two facts stay visible whether or not birth time is known. The cusp flag is the extra warning for unknown time.",
        "This page does not score Venus with a partner’s Mars. That job belongs to Venus–Mars Attraction, which prints both directions and orbs. This page also does not compute Venus aspects to natal Saturn or the Moon. Use Synastry Chart or Birth Chart Compatibility when you have two birth dates.",
        "Sun-sign love profiles on Zodiac Love describe identity. If your Venus sign differs from your Sun sign, the Venus card is the better affection-style source.",
      ],
    },
  ],
};
