import type { EducationalContent } from "@/components/education/EducationalSections";

export const exCompatEducation: EducationalContent = {
  toolId: "ex-compatibility",
  howItWorks: {
    paragraphs: [
      "This calculator runs the same chart-compatibility model used for current relationships, then frames the result as a retrospective. You enter your birth details and your ex-partner’s birth details. The engine builds two tropical natal charts and scores emotional bond, communication, romance, shared values, and long-term pattern. The overall percentage from that model is computed, but the result block on this page leads with the five dimension scores rather than a reunion headline.",
      "The narrative looks at Mercury signs for communication, Moon signs for emotional fit, and Venus signs for what first attracted you. A dimension at 70 or higher uses the warmer copy; below 70 uses the more cautious copy. Challenges from the synastry model are quoted as patterns, not as reasons someone will return. A synastry report can follow for the aspect list.",
      "This tool does not predict reunion. It does not score “reunion potential.” It does not say whether an ex will come back. Those questions are about future choices, and a natal comparison cannot answer them. The opening note on the calculator states that limit.",
      "Use the reading to notice what you needed, what clashed, and what you might repeat. Then close the tab. Astrology here is a mirror for the past relationship, not a forecast of the next message.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Original attraction",
        body: "The romance card uses your Venus and your ex’s Venus attraction line, plus the romance score. Attraction can be real even when the relationship ended. The page does not treat attraction as a reason to restart.",
      },
      {
        heading: "Communication pattern",
        body: "Mercury signs and the communication score describe how talks likely flowed or snagged. Different Mercury styles often show up as “we kept missing each other.” The communication bonus in the score comes from harmonious Mercury contacts, not from Mercury signs alone.",
      },
      {
        heading: "Emotional needs",
        body: "Moon signs describe what each person needed to feel safe. A mismatch here often outlasts the first spark. Your Moon needs remain relevant in the next relationship. The emotional score uses harmonious Moon contacts across the charts.",
      },
      {
        heading: "Recurring challenges",
        body: "The first challenge from the synastry model is shown as a pattern to recognise. Recognising a pattern is not the same as predicting that the pattern will resume with the same person.",
      },
      {
        heading: "What to take forward",
        body: "Your Moon needs and Venus expression travel with you. The takeaway card quotes those two lines from your chart. The useful outcome is self-knowledge, not a reunion plan.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Synastry does not expire when a relationship ends. The contacts that described the bond still describe the bond. What changes is the question. A current couple asks how to live with the contacts. A retrospective asks what the contacts felt like.",
      "Some contacts are sticky: tight Pluto or Saturn aspects can correlate with bonds that are hard to forget. Stickiness is not destiny. It is intensity. This page does not convert intensity into a reunion score. Pluto contacts can appear in the aspect list; they are not given a separate reunion weight.",
      "Outer-planet transits after a breakup can change how a person experiences the same natal chart. This calculator does not compute those transits. It stays with the natal synastry.",
      "If you want a current-relationship score, use Birth Chart Compatibility or Marriage Compatibility. If you want your own repeating patterns, use Relationship Pattern Analyzer. This page stays with the past pair.",
    ],
  },
  extraSections: [
    {
      title: "Scoring model behind the retrospective",
      paragraphs: [
        "calculateChartCompatibility counts major inter-chart aspects among Sun through Pluto. Base score = 50 + (harmony ratio − 0.5) × 60. Romance adds 10 if any harmonious Venus–Mars cross-aspect exists. Emotional, communication, and values add 3 for each harmonious Moon, Mercury, or Sun contact. Long-term averages the emotional and values bonuses. Scores are clamped to 0–100.",
        "The cards then compare that number with 70. Communication copy and emotional copy both use that threshold. Romance copy uses the same 70 cut. The threshold is a wording switch, not a second score.",
      ],
    },
    {
      title: "What this retrospective will not do",
      paragraphs: [
        "It will not say whether your ex will return. It will not score reunion chances. It will not recommend contact. Those are decisions and future events. The calculator only restates the natal synastry of two charts you already lived.",
        "If the reading stirs up distress, that is a human response, not a chart instruction. The useful line on the result is the takeaway about your own Moon needs and Venus expression, which remain yours in later relationships.",
        "Without birth time, planets use noon and the Moon may be uncertain. Houses are omitted unless time and city are both present. The dimension scores still run from planet-to-planet aspects.",
      ],
    },
  ],
};
