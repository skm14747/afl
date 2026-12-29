import type { EducationalContent } from "@/components/education/EducationalSections";

export const twinFlameEducation: EducationalContent = {
  toolId: "twin-flame-calculator",
  howItWorks: {
    paragraphs: [
      "No birth chart certifies a twin flame. This page says that on first paint, before any calculation. The twin-flame idea is a spiritual story. Astrology can list intense synastry contacts. It cannot prove a shared soul or a destined reunion.",
      "What the calculator actually does: it builds two tropical natal charts, computes major synastry aspects, and checks five indicators. Venus–Mars cross-aspects of any nature. Harmonious Moon contacts where one planet is the Moon and the other is not. Sun–Moon cross-aspects of any nature. Any Saturn contacts. Whether both people share a Venus sign. Each present indicator prints the aspect names and orbs so you can see how tight the contact is. Saturn listings are capped at the first four contacts.",
      "The headline count is “N of 5 indicators present.” That is a tally, not a twin-flame score. A pair with five indicators is a chart with several intense contacts. A pair with zero indicators can still have a serious relationship through other channels.",
      "The page also lists the full major-aspect grid with orbs and can show a synastry report. Birth time and city improve the Moon and unlock houses, but the indicators used here are planet-to-planet and do not require the Ascendant. Nodes, Pluto-as-twin-flame, and mirror scores are not part of the five checks. The natal chart object does compute a mean North Node, but this page does not score nodal contacts.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "The disclaimer is the first fact",
        body: "If a site tells you a chart confirmed a twin flame, it is selling a certainty the technique cannot support. This tool refuses that claim in the opening HTML.",
      },
      {
        heading: "Venus–Mars with orbs",
        body: "Cross-aspects between Venus and Mars are the classical chemistry contacts. The indicator lists each contact and its orb, including squares and oppositions. A 0.8° conjunction is not the same as a 7.5° conjunction.",
      },
      {
        heading: "Moon and Sun–Moon",
        body: "The lunar indicator counts harmonious Moon contacts with the other person’s planets, not Moon–Moon alone and not hard Moon aspects. Sun–Moon contacts count whether harmonious or challenging. Absence of these contacts does not mean the relationship is unreal.",
      },
      {
        heading: "Saturn contacts",
        body: "Any Saturn aspect between the charts counts, harmonious or challenging. Saturn can describe duty, lessons, and endurance. Those contacts are common in long relationships. They are not proof of a karmic twin.",
      },
      {
        heading: "Same Venus sign",
        body: "Shared Venus signs often mean similar affection styles. That is familiarity, not a twin-flame certificate. Different Venus signs print as complementary styles, not as a failed test.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Twin-flame language is modern and spiritual. Classical astrology has synastry, composite charts, and timing. It does not have a twin-flame certification procedure. This page borrows synastry contacts that people already associate with intense bonds, then stops.",
      "Intense contacts can feel fated because they are loud: tight orbs, personal planets, Saturn colour. Loud is not the same as destined. Many long, kind relationships have quieter charts.",
      "If you want the scored reading, use Birth Chart Compatibility. If you want the wheel, use Synastry Chart. If you want a one-person Venus–Moon–Mars profile, use the Soulmate Calculator. This page stays with labelled indicators and orbs.",
      "Unknown birth time still allows most of these planet aspects. Treat the Moon as less certain if it sat near a sign change that day. Houses are unused by the five checks.",
    ],
  },
  extraSections: [
    {
      title: "The five checks, as the code runs them",
      table: {
        caption: "Present means the pattern was found. It does not grade the relationship.",
        headers: ["Indicator", "What counts as present", "What is printed"],
        rows: [
          ["Venus–Mars Connection", "Any Venus–Mars cross-aspect in major orb", "Each contact with orb"],
          ["Lunar Bond", "At least one harmonious Moon contact with a different planet", "Count and orbs of those harmonious contacts"],
          ["Sun–Moon Exchange", "Any Sun–Moon cross-aspect in major orb", "Each contact with orb"],
          ["Saturn Contacts", "Any aspect involving Saturn", "Up to four contacts with orbs"],
          ["Venus Alignment", "Both Venus signs identical", "The shared sign, or the two different signs"],
        ],
      },
    },
    {
      title: "How to read an indicator",
      paragraphs: [
        "A present indicator lists the contacts and their orbs. Read the orb. A tight Sun–Moon conjunction is a different contact from a wide one. An absent indicator means that particular pattern was not in orb. It does not grade the relationship.",
        "The count of present indicators is a tally of five checks. It is not a twin-flame percentage. The first sentence on the calculator remains the rule: no chart certifies a twin flame.",
        "The aspect list under the indicators includes every major synastry contact with its orb, so you can see contacts that are not part of the five checks. If you need a scored compatibility reading rather than a tally, open Birth Chart Compatibility. If you need the wheel, open Synastry Chart.",
      ],
    },
  ],
};
