import type { EducationalContent } from "@/components/education/EducationalSections";

export const birthChartCompatEducation: EducationalContent = {
  toolId: "birth-chart-compatibility",
  howItWorks: {
    paragraphs: [
      "This page is the scored synastry reading. It builds two tropical natal charts with astronomy-engine, prints a planet table with sign, degree, and retrograde marks, then runs calculateChartCompatibility. That model collects major inter-chart aspects among Sun through Pluto and turns them into overall, emotional, communication, romance, values, and long-term scores, plus strengths, challenges, and a summary.",
      "The arithmetic is public. Harmony ratio is harmonious aspects divided by total aspects. Base score = 50 + (harmony ratio − 0.5) × 60. Romance adds 10 if any harmonious Venus–Mars cross-aspect exists. Emotional, communication, and values add 3 for each harmonious Moon, Mercury, or Sun contact. Long-term averages the emotional and values bonuses. Overall averages the romance, emotional, and communication bonuses onto the base. Every score is rounded and clamped to 0–100. Conjunctions are neutral in the engine, so they do not count as harmonious in the ratio.",
      "Synastry Chart is the companion page for the wheel and the full aspect grid. Use that page when you want to inspect every contact by orb. Stay here when you want the scored narrative and the planet comparison table. Both pages accept the same birth details and saved charts.",
      "When birth time is missing, planets are computed at noon. The Moon may be uncertain. Houses and the Ascendant are omitted, so house overlays cannot be scored. When time and city are both present, whole-sign houses are available to the underlying chart even if this page’s public table focuses on planets. Scores describe chart contacts. They are not a probability that two people will marry or separate. All calculation stays in the browser.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Planet table",
        body: "Sun through Pluto for both people, with degree and retrograde. Use the table to see whether a high score is coming from personal planets or from slower generational contacts. Retrograde is marked when the planet’s longitude was decreasing around the birth instant.",
      },
      {
        heading: "Dimension scores",
        body: "Emotional, communication, romance, values, and long-term figures split the reading. A couple can score high on romance and lower on communication. The split is more useful than the overall percentage alone. Romance is a switch: one harmonious Venus–Mars contact adds the full +10.",
      },
      {
        heading: "Aspect list with orbs",
        body: "Each listed aspect includes the orb. A tight Venus–Mars contact matters more in practice than a wide outer-planet sextile, even if both count toward the model. Challenges quote up to three challenging contacts.",
      },
      {
        heading: "Strengths and challenges",
        body: "The narrative pulls from the aspect pattern. A harmonious Venus–Mars contact becomes a romance strength. Several harmonious Moon contacts become an emotional strength. Hard clusters become growth areas. Neither list is a reason to start or end a relationship.",
      },
      {
        heading: "Versus the wheel page",
        body: "If you need house overlays, the biwheel, or theme-grouped tables, open Synastry Chart. If you need the percentage and the written reading, stay on this page.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Full-chart compatibility is Western synastry. It compares every planet with every planet rather than isolating Sun signs. A difficult Sun-sign match can sit beside easy Venus and Moon contacts, and the scored model tries to reflect that mix.",
      "The natal chart is a snapshot of tropical longitudes at the birth instant. Comparing two snapshots is about angular relationships. Conjunction, sextile, square, trine, and opposition are the major contacts this engine scores. Minor aspects are not included.",
      "Birth time changes the Moon most often, and it is required for houses. The scoring can still run without time, with the limits stated on the form. For Rising-sign work, use Rising Sign Compatibility, which refuses to run without time and city.",
      "No chart comparison accounts for free will, timing, or the rest of a life. Treat the score as a structured reading of contacts, then look at the actual aspect list before you trust the headline number.",
    ],
  },
  extraSections: [
    {
      title: "Score formula used on this page",
      table: {
        caption: "calculateChartCompatibility. Conjunctions do not add to the harmony ratio.",
        headers: ["Output", "Formula"],
        rows: [
          ["Base", "50 + (harmonious / total − 0.5) × 60"],
          ["Romance", "Base + 10 if any harmonious Venus–Mars cross-aspect"],
          ["Emotional", "Base + 3 × harmonious Moon contacts"],
          ["Communication", "Base + 3 × harmonious Mercury contacts"],
          ["Values", "Base + 3 × harmonious Sun contacts"],
          ["Long-term", "Base + (emotional bonus + values bonus) / 2"],
          ["Overall", "Base + (romance + emotional + communication bonuses) / 3"],
        ],
      },
    },
    {
      title: "How this page differs from Synastry Chart",
      paragraphs: [
        "Both pages build the same two tropical charts. Birth Chart Compatibility leads with scores, strengths, and challenges. Synastry Chart leads with the wheels and the aspect grid grouped by theme. If a score surprises you, open the grid and read the tightest orbs.",
        "Saved charts work on both pages. Enter time and city when you have them so the Moon and, where relevant, houses are less approximate. Without time, treat the Moon as a noon estimate.",
        "The planet table is the audit trail for the score. If Person A’s Venus is retrograde, that mark appears beside the degree. If two Moons sit at 2° and 28° of neighbouring signs, the signs differ even though the longitudes are close. Read degrees before you argue with a percentage.",
      ],
    },
  ],
};
