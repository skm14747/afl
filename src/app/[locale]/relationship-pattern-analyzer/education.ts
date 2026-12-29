import type { EducationalContent } from "@/components/education/EducationalSections";

export const relationshipPatternEducation: EducationalContent = {
  toolId: "relationship-pattern-analyzer",
  howItWorks: {
    paragraphs: [
      "This tool asks why the same type of partner or the same fight keeps showing up. It uses one birth chart. Venus, Mars, Moon, and Saturn signs are computed with astronomy-engine. Attachment tendency is scored from the elements of the Moon, Venus, and Saturn. Attraction copy follows Venus in sign. Recurring themes follow Venus–Mars element pairs, Moon–Saturn sign distance, and Mars element. Themes are capped at four.",
      "The model is sign and element based. Moon–Saturn conjunction, square, trine, or opposition is judged from sign distance, not from exact degree orbs. Houses are not required. The 7th house, its ruler, and the lunar nodes are not part of this calculator. Education on this page will not claim those factors.",
      "The result names an attachment tendency — secure, anxious, avoidant, or fearful-avoidant — with a clear note that this is not a clinical assessment. If two styles tie, the later style in the engine’s loop wins only when its score is strictly greater, so the first style to reach the high score stays. Themes include a planetary basis and a growth suggestion. Key placements list Venus, Mars, Moon, and Saturn with their roles.",
      "If birth time is missing, noon is used. Venus, Mars, and Saturn are usually reliable. The Moon can be uncertain on a cusp day. City is not required because houses are not used.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Why the type repeats",
        body: "Venus in sign describes the partner qualities you find attractive. Repeating a type often means repeating a Venus preference, even when the faces change.",
      },
      {
        heading: "Attachment tendency",
        body: "Element weights from Moon, Venus, and Saturn produce a tendency label. Water Moons add anxious weight 3. Earth Moons add secure weight 3. Fire and Air Moons add avoidant weight 2. This is a chart sketch, not a diagnosis.",
      },
      {
        heading: "Venus–Mars split",
        body: "If Venus and Mars sit in clashing elements, attraction and pursuit can point at different kinds of people. Same-element Venus and Mars add an aligned-desire theme. Fire–Water and Air–Earth pairs add specific split themes.",
      },
      {
        heading: "Moon–Saturn distance",
        body: "Same-sign or opposite Moon and Saturn can describe emotional guarding. A square can describe friction between feeling and duty. A trine can describe practiced maturity. These are sign aspects. Other Moon–Saturn distances do not add a theme.",
      },
      {
        heading: "Growth edge",
        body: "The growth paragraph follows the attachment tendency. Awareness is the useful output. Patterns can change. The natal chart is a starting map.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Psychological astrology reads the natal chart as a map of habits. Venus is taste. Mars is pursuit. The Moon is the need for safety. Saturn is fear, duty, and the walls people build. Those four planets are enough to sketch a repeating love pattern without pretending to a full clinical history.",
      "Earlier copy on this page mentioned 7th-house rulers and the nodes. Those techniques need a known Ascendant or a nodal calculation used in the reading. This analyzer does not apply them. Sign and element relationships are what the code implements.",
      "Attachment language is borrowed from psychology as a metaphor. Childhood, culture, and later relationships shape attachment more directly than a chart. If you need clinical help, see a licensed professional.",
      "Use this page for the one-person pattern. Use Synastry Chart when you want to see how your pattern meets a specific partner’s chart.",
    ],
  },
  extraSections: [
    {
      title: "Attachment weights used by this analyzer",
      paragraphs: [
        "Each of Moon, Venus, and Saturn contributes one tendency and a weight. The highest total wins. Fearful-avoidant can appear only from Saturn in a Fire sign, unless that weight loses to a larger Moon or Venus total.",
      ],
      table: {
        caption: "ATTACHMENT_TENDENCIES in the engine. Weight is added to that style’s score.",
        headers: ["Placement", "Element", "Tendency", "Weight"],
        rows: [
          ["Moon", "Fire", "Avoidant", "2"],
          ["Moon", "Earth", "Secure", "3"],
          ["Moon", "Air", "Avoidant", "2"],
          ["Moon", "Water", "Anxious", "3"],
          ["Venus", "Fire", "Avoidant", "1"],
          ["Venus", "Earth", "Secure", "2"],
          ["Venus", "Air", "Avoidant", "1"],
          ["Venus", "Water", "Anxious", "2"],
          ["Saturn", "Fire", "Fearful-avoidant", "1"],
          ["Saturn", "Earth", "Secure", "1"],
          ["Saturn", "Air", "Avoidant", "1"],
          ["Saturn", "Water", "Anxious", "1"],
        ],
      },
    },
    {
      title: "Theme rules the calculator actually applies",
      paragraphs: [
        "If Venus and Mars share an element, the aligned-desire theme is added. Fire Venus with Water Mars, or the reverse, adds Passion Meets Emotion. Air Venus with Earth Mars, or the reverse, adds Mind vs Body. Other Venus–Mars element pairs do not add a Venus–Mars theme.",
        "Moon–Saturn sign distance 0 or 6 adds Emotional Guarding. Distance 3 adds Emotional Friction with Security. Distance 4 adds Emotional Maturity. Fire Mars adds The Chase Dynamic. Water Mars adds Emotional Intensity Seeking. Air or Earth Mars does not add a Mars-element theme.",
        "If fewer than two themes fire, the calculator adds a fallback Growth Through Partnership theme. The 7th house, Descendant ruler, and lunar nodes are not scored here.",
      ],
    },
  ],
};
