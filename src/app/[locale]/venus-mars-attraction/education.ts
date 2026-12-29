import type { EducationalContent } from "@/components/education/EducationalSections";

export const venusMarsEducation: EducationalContent = {
  toolId: "venus-mars-attraction",
  howItWorks: {
    paragraphs: [
      "This calculator builds two tropical natal charts and inspects Venus and Mars contacts. The core question is directional: Person A’s Venus to Person B’s Mars, and Person B’s Venus to Person A’s Mars. Those two lines are not the same. One direction can be a tight trine while the other sits outside orb.",
      "After calculation the page prints both directions with the angular separation and, when a major aspect is in orb, the aspect name and orb. It also lists Venus–Venus and Mars–Mars contacts when they fall inside the standard major orbs. There is no single chemistry percentage. The reading is the contact list.",
      "FAQ copy is on the page before you calculate, so the method is visible on first paint. Birth time is optional. Venus and Mars signs rarely change during a day. Degrees still improve when time is known, and orbs are degree measurements. City is optional; Venus and Mars longitudes do not need the Ascendant.",
      "If no Venus–Mars aspect is in orb, the page still shows the raw separations for both directions. If Venus–Venus and Mars–Mars are also quiet, it says so. Attraction can travel through Moon, Sun–Venus, or house overlays, which Synastry Chart lists.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "A’s Venus to B’s Mars",
        body: "This direction describes how Person B’s pursuit meets Person A’s affection style. A flowing aspect often feels like B wants what A naturally offers. The page prints the name, orb, and raw separation even when the aspect is outside orb.",
      },
      {
        heading: "B’s Venus to A’s Mars",
        body: "The reverse direction can differ. Mutual Venus–Mars contacts are louder than a one-way contact. The result always shows both lines.",
      },
      {
        heading: "Orb",
        body: "Orb is the distance from the exact aspect. Conjunction and opposition allow 8°. Trine allows 8°. Square allows 7°. Sextile allows 6°. Tighter is stronger.",
      },
      {
        heading: "Venus–Venus and Mars–Mars",
        body: "Venus–Venus describes shared taste. Mars–Mars describes shared drive and conflict tempo. They support the chemistry picture when the cross-aspects are quiet. Those cards come from the full synastry aspect list.",
      },
      {
        heading: "Hard aspects",
        body: "Squares and oppositions are tense, not forbidden. Many couples report strong attraction with a Venus–Mars square. The page describes friction without calling it a failure. A conjunction is treated as intense and magnetic, neither simply harmonious nor simply tense.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Venus is the receptive, magnetic principle: what you find beautiful and how you bond. Mars is the pursuing principle: how you act on desire. Cross-aspects between them are the classical synastry signature of romantic and physical chemistry.",
      "Direction matters because each person has both planets. A chart comparison that only said “Venus–Mars exists” would hide which person is the Venus and which is the Mars in that contact.",
      "This page does not score the whole relationship. Moon contacts, Saturn contacts, and the Ascendant are out of scope here. Use Synastry Chart or Birth Chart Compatibility for those.",
      "Tropical degrees are used. The orbs match the rest of the Western tools on this site so a 2.1° trine means the same thing on every page.",
    ],
  },
  extraSections: [
    {
      title: "Major orbs used for Venus and Mars contacts",
      table: {
        headers: ["Aspect", "Angle", "Orb"],
        rows: [
          ["Conjunction", "0°", "8°"],
          ["Sextile", "60°", "6°"],
          ["Square", "90°", "7°"],
          ["Trine", "120°", "8°"],
          ["Opposition", "180°", "8°"],
        ],
      },
    },
    {
      title: "How the overall chemistry note is chosen",
      paragraphs: [
        "If two or more Venus–Mars cross-aspects appear, the note calls the signature unusually strong. If exactly one Venus–Mars contact appears, the note says there is a clear line of attraction and other aspects decide the daily texture. If only Venus–Venus or Mars–Mars contacts appear, the note says chemistry may build through shared taste or shared energy rather than instant magnetism.",
        "If none of those contacts sit inside orb, the note still names both Venus signs and both Mars signs. That is a placement summary, not a claim that attraction is absent. The directional lines above the note still print the raw separations.",
        "Minor aspects such as semisextile and quincunx are not used on this page. A 32° separation is reported as separation only, not as a named chemistry aspect.",
      ],
    },
  ],
};
