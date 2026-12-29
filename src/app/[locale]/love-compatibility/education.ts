import type { EducationalContent } from "@/components/education/EducationalSections";

export const loveCompatEducation: EducationalContent = {
  toolId: "love-compatibility",
  howItWorks: {
    paragraphs: [
      "This calculator is a Sun-sign comparison. You pick two zodiac signs. The tool never asks for a birth date, birth time, or city, because it does not compute planetary longitudes. It measures the angular distance between the two signs on the twelve-sign wheel and maps that distance to a classical aspect: conjunction (same sign), semisextile, sextile, square, trine, quincunx, or opposition.",
      "Scores are looked up from that aspect, then adjusted slightly for element. Same-element pairs receive a +5 bonus on every dimension. Fire–Air and Earth–Water receive a +3 complementary-element bonus. The result is five dimension scores — emotional connection, communication, romance, shared values, and long-term potential — plus an overall blend, a short summary, strengths, and growth areas. Every score is clamped between 0 and 100.",
      "Because the input is only two signs, the reading is the same for every Aries–Libra pair. A full synastry chart uses real Venus, Moon, Mars, and Saturn degrees. After you calculate, this page links the canonical pair article, the synastry wheel, and the compatibility hub so you can go deeper if you have birth data.",
      "All of this runs in the browser. There is no astronomy-engine call on this page. The astronomy-engine library is used by birth-date tools such as Venus Sign, Moon Sign Compatibility, and Synastry Chart, not by this sign picker. The compatibility hub uses a different blend — 40% element score and 60% aspect score — so a hub percentage can differ from the overall number on this calculator.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "The aspect between the two signs",
        body: "Signs four apart share an element (trine). Signs two apart form a sextile. Signs three apart form a square. Opposite signs sit 180° apart. Same signs form a conjunction. The aspect sets the baseline texture: ease, stimulation, friction, or polarity.",
      },
      {
        heading: "Elemental harmony",
        body: "Fire with Air and Earth with Water are the complementary pairings this model treats as supportive (+3). Same-element pairs share instinctive pace even when modalities differ (+5). Fire–Water and Earth–Air receive no element bonus.",
      },
      {
        heading: "Modality as communication style",
        body: "Cardinal signs (Aries, Cancer, Libra, Capricorn) start things. Fixed signs (Taurus, Leo, Scorpio, Aquarius) hold ground. Mutable signs (Gemini, Virgo, Sagittarius, Pisces) adapt. Two Cardinal signs both want to lead. Two Fixed signs both resist a sudden change of plan. Modality is described in the reading; it is not a separate score input.",
      },
      {
        heading: "What this score is not",
        body: "The percentage is a structured sign-to-sign model, not a prediction of whether two people will stay together. Venus, Moon, Mars, Saturn, and houses are invisible here. Use those placements when you have birth dates.",
      },
      {
        heading: "Where to go after the score",
        body: "Each calculated pair has a canonical article at /compatibility/{sign}-and-{sign}. The synastry chart draws the wheel and aspect grid. Birth chart compatibility returns a scored full-chart reading. The compatibility hub lists the sign tools together.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Sun-sign compatibility is the public face of synastry. The Sun describes core identity and life direction. When two Suns form a harmonious aspect by sign, people often share a compatible tempo. That is a useful first filter. It is also a coarse one: two people with the same Sun signs can have opposite Moons and very different needs.",
      "Classical aspect theory assigns meaning to the angle between signs. A trine (120°) is traditionally easy. A sextile (60°) is cooperative. A square (90°) is effortful and stimulating. An opposition (180°) is magnetic and polar. This calculator uses those sign distances. It does not apply degree orbs, because signs have no degree unless you compute a chart.",
      "Elemental theory is older than psychological astrology. Fire and Air are outward and active. Earth and Water are inward and receptive. The most natural traditional pairings combine complementary polarities. The calculator encodes that idea as a small score bonus, not as a verdict.",
      "If you want the astronomy, use a tool that takes a date. Venus, Moon, Mars, and the Ascendant all need an ephemeris. This page stays with signs so it can answer the common query — “are Aries and Libra compatible?” — without pretending to be a natal chart.",
    ],
  },
  extraSections: [
    {
      title: "Sign distance and the aspect used",
      paragraphs: [
        "The wheel has twelve signs of 30° each. Distance is counted in signs, wrapping so the shortest path is used. The table below is the same mapping the score lookup uses.",
      ],
      table: {
        caption: "Sign steps and the aspect name this calculator uses.",
        headers: ["Signs apart", "Aspect", "Typical reading"],
        rows: [
          ["0", "Conjunction", "Same sign: shared style, possible echo chamber"],
          ["1", "Semisextile", "Adjacent signs: adjustment, not instinctive ease"],
          ["2", "Sextile", "Complementary elements: cooperative spark"],
          ["3", "Square", "Same modality, clashing elements: friction and drive"],
          ["4", "Trine", "Same element: natural flow"],
          ["5", "Quincunx", "Awkward angle: translation required"],
          ["6", "Opposition", "Polar signs: attraction through difference"],
        ],
      },
    },
    {
      title: "Base scores before the element bonus",
      paragraphs: [
        "These are the lookup values for each aspect. After the lookup, the same-element bonus (+5) or complementary-element bonus (+3) is added to overall and to every dimension, then each figure is clamped to 0–100. Aries–Leo is a trine with shared Fire, so overall becomes 88 + 5 = 93. Aries–Libra is an opposition with no element bonus, so overall stays 72.",
      ],
      table: {
        caption: "Lookup scores used by getSignCompatibilityScore. Element bonus is applied after this table.",
        headers: ["Aspect", "Overall", "Emotional", "Communication", "Romance", "Values", "Long-term"],
        rows: [
          ["Conjunction", "78", "82", "80", "75", "85", "72"],
          ["Semisextile", "55", "50", "58", "52", "55", "58"],
          ["Sextile", "80", "75", "85", "78", "78", "82"],
          ["Square", "52", "48", "50", "65", "45", "48"],
          ["Trine", "88", "90", "85", "92", "86", "90"],
          ["Quincunx", "48", "45", "50", "55", "42", "46"],
          ["Opposition", "72", "68", "70", "82", "65", "70"],
        ],
      },
    },
    {
      title: "How this differs from pair pages and the hub",
      paragraphs: [
        "Love Compatibility uses the lookup table above. Each /compatibility pair page and the compatibility hub use calculatePairScore: overall = round(element score × 0.4 + aspect score × 0.6). Those two formulas can print different percentages for the same two signs. Read the method on the page you are using. Neither number is a natal-chart synastry score.",
        "Strengths appear when a dimension is 80 or higher. Challenges appear when a dimension is below 55, plus a short aspect-specific note. The summary sentence names the aspect. None of that copy inspects a birth chart.",
      ],
    },
  ],
};
