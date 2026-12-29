import type { EducationalContent } from "@/components/education/EducationalSections";

export const synastryEducation: EducationalContent = {
  toolId: "synastry-chart",
  howItWorks: {
    paragraphs: [
      "This page is the synastry wheel and aspect grid. It builds a tropical natal chart for each person with astronomy-engine, draws both wheels, and lists every planet-to-planet major aspect between the charts, sorted by orb and grouped by theme. House overlays appear only when both charts have an Ascendant, which requires birth time and a city. Overlays use whole-sign houses counted from the target Ascendant.",
      "Birth chart compatibility uses the same charts but leads with a scored reading: overall percentage, dimension scores, strengths, and challenges. Come here when you want to inspect the contacts. Go there when you want the scored narrative. Relationship Forecast is a different job again: dated transits to the composite chart.",
      "Unknown time has rules. Without a clock time, planets are computed at noon. The Moon may be flagged uncertain if it changed signs that day. The Ascendant, houses, and house overlays are omitted. Venus, Mars, Jupiter, and Saturn signs are usually stable from the date alone. The Moon is the placement most likely to move.",
      "Major orbs on this site are conjunction 8°, sextile 6°, square 7°, trine 8°, and opposition 8°. The orb column is the distance from exact. A 0.4° Venus–Mars trine is tighter than a 7.6° trine. Colour marks harmonious versus tense. Conjunctions are stored as neutral in the engine and shown as intense on this page. The sample grid on this page is labelled as a sample so crawlers and first-time visitors can see the format before they calculate. Minor aspects are not included in the default grid.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "The biwheel",
        body: "Each wheel is one natal chart. Comparing them visually shows clustered signs and repeated contacts. The aspect table is the precise list; the wheel is the map.",
      },
      {
        heading: "Aspect grid with orbs",
        body: "Every listed contact names both planets, the aspect, and the orb. Themes group chemistry (Venus and Mars), emotional bond (Moon), identity (Sun), communication (Mercury), and long-term growth (Saturn and Pluto). The comparison is every planet to every planet, Sun through Pluto, so there can be up to 100 planet pairs before orb filtering.",
      },
      {
        heading: "House overlays",
        body: "When both people supply time and city, one person’s planets are placed in the other’s whole-sign houses. The page computes overlays in both directions: A’s planets in B’s houses, and B’s planets in A’s houses. Overlays show which life areas a partner activates. Without time, this block stays empty on purpose.",
      },
      {
        heading: "Unknown-time limits",
        body: "A synastry chart without times is still useful for Sun, Venus, Mars, and outer planets. Treat the Moon as provisional if the cusp warning would fire, and do not expect Ascendant contacts.",
      },
      {
        heading: "Scored reading elsewhere",
        body: "The overview on this page can show a compatibility report, but the dedicated scored reading lives on Birth Chart Compatibility. Use that page when the question is “how do these charts score?” rather than “which aspects are exact?”",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Synastry compares two natal charts. Hellenistic authors already compared charts for partnership. The modern grid lists conjunction, sextile, square, trine, and opposition between one person’s planets and the other’s. Each contact is a hypothesis about a repeated dynamic, not a verdict.",
      "House overlays need the Ascendant. The Ascendant needs local sidereal time, so it needs clock time, latitude, and longitude. That is why this form offers time and city even though a date-only chart can still produce an aspect grid.",
      "No single aspect makes or breaks a relationship. Astrologers look for patterns: clusters of harmonious contacts, clusters of hard contacts, and whether personal planets (Sun, Moon, Venus, Mars) are involved. Outer-planet contacts colour a generation as much as a couple.",
      "Tropical positions are used throughout. Lahiri sidereal positions belong to Kundli Matching. Composite midpoints belong to Composite Chart. Keep the techniques separate so each page answers one question.",
    ],
  },
  extraSections: [
    {
      title: "Major aspect orbs on this chart",
      table: {
        caption: "Default major orbs. Tighter orbs are listed first after calculation. Minor aspects are omitted.",
        headers: ["Aspect", "Angle", "Orb", "Nature"],
        rows: [
          ["Conjunction", "0°", "8°", "Intense / fused"],
          ["Sextile", "60°", "6°", "Harmonious"],
          ["Square", "90°", "7°", "Tense"],
          ["Trine", "120°", "8°", "Harmonious"],
          ["Opposition", "180°", "8°", "Tense / polar"],
        ],
      },
    },
    {
      title: "Unknown birth time",
      table: {
        caption: "What this page can still compute.",
        headers: ["Data missing", "Still shown", "Omitted or flagged"],
        rows: [
          ["Birth time", "Planet signs and most degrees; aspect grid", "Houses, overlays, Ascendant aspects"],
          ["Birth city", "Planet positions if time exists", "Ascendant and houses"],
          ["Both", "Noon planet chart and aspects", "Moon may be uncertain; no overlays"],
        ],
      },
    },
    {
      title: "What the grid does not include",
      paragraphs: [
        "The default aspect list uses major aspects only. Semisextile, semisquare, sesquisquare, and quincunx exist in the engine as minor aspects with 2–3° orbs, but this page does not turn that option on. A contact that is 4° from a square is out of orb and will not appear.",
        "The North Node is computed for each natal chart, but the synastry loop compares Sun through Pluto. Nodal contacts are not listed in the grid. Part of Fortune appears only when the Ascendant can be computed.",
        "Saved charts on the form reuse previously entered birth details. They do not change the calculation rules. Enter time and city when you have them so overlays can appear.",
      ],
    },
  ],
};
