import type { EducationalContent } from "@/components/education/EducationalSections";

export const marsSignEducation: EducationalContent = {
  toolId: "mars-sign-compatibility",
  howItWorks: {
    paragraphs: [
      "This calculator finds each person’s tropical Mars sign from the birth date with astronomy-engine, then compares the two Mars signs. Mars stays in a sign for roughly six to seven weeks, longer when retrograde, so a birth date is usually enough. Time is optional. City is not required.",
      "The compatibility figure comes from the sign distance: same sign 85, trine 92, sextile 82, opposition 72, square 55, and the remaining angles (semisextile and quincunx) 48. Each pair receives a passion paragraph, a conflict-style paragraph, and advice. Individual Mars cards describe drive, desire, conflict, and chemistry for that sign. Degree and retrograde are printed on the result cards.",
      "A twelve-sign Mars table is part of the first HTML on this page, so every Mars sign’s drive and conflict style is readable without calculating. The calculator then personalises the pair. Scores of 75 or higher use the gold badge; 55–74 use cosmic; below 55 use rose.",
      "This is Mars-to-Mars only. Venus–Mars cross-aspects, which many astrologers check first for attraction, live on Venus–Mars Attraction and on the full Synastry Chart. Those pages use degrees and orbs. This page uses Mars signs.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Desire and pursuit",
        body: "Mars describes how you go after what you want. Fire Mars starts fast. Earth Mars builds slowly. Air Mars wants a mental spark. Water Mars wants emotional safety before desire opens.",
      },
      {
        heading: "Conflict style",
        body: "Mars is also anger and assertion. Two Mars signs that fight the same way can escalate quickly and repair quickly. Two Mars signs that fight differently need translation.",
      },
      {
        heading: "The pair score",
        body: "Trines score highest in this model (92). Squares score 55 because the same modality meets clashing elements. Opposition scores 72: magnetic and polarising. Semisextile and quincunx both score 48. The number is a sign model, not a bedroom forecast.",
      },
      {
        heading: "Retrograde Mars",
        body: "If Mars was retrograde at birth, the result badges it. Traditional interpretation treats retrograde Mars as more internalised pursuit — still Mars, less outwardly displayed. The score itself uses signs, not the retrograde flag.",
      },
      {
        heading: "What this page does not do",
        body: "It does not score Venus. It does not compute houses. It does not use sidereal Mars. For Vedic matching, use Kundli Matching.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Mars rules Aries and is the traditional ruler of Scorpio. It is the active, cutting principle: heat, effort, and the will to separate one thing from another. In love charts it describes pursuit and friction as much as sexuality.",
      "Mars–Mars synastry asks whether two drives cooperate. Venus–Mars synastry asks whether one person’s desire meets the other’s affection. Both matter. This page isolates the first question so the Mars sign table can stay readable.",
      "Because Mars is slower than the Moon, unknown birth time rarely changes the sign. The exception is a birthday when Mars changed signs. Optional time on the form covers that case.",
      "Scores and copy are interpretive. Two people with a low Mars score can still build a good relationship by naming conflict styles out loud. Two people with a high score can still harm each other. Astrology is a language, not a permission slip.",
    ],
  },
  extraSections: [
    {
      title: "Mars sign-distance scores used on this page",
      paragraphs: [
        "Distance is counted in signs on the twelve-sign wheel, wrapping so the shortest path is used. The table is the same lookup the calculator uses. There is no element bonus on this page, unlike Love Compatibility.",
      ],
      table: {
        caption: "Mars–Mars score by sign distance.",
        headers: ["Signs apart", "Aspect", "Score", "Reading used in the result"],
        rows: [
          ["0", "Same sign", "85", "Matched intensity; possible power struggle"],
          ["2", "Sextile", "82", "Complementary spark; productive disagreement"],
          ["3", "Square", "55", "Same pace, clashing fuel"],
          ["4", "Trine", "92", "Same element; drives flow"],
          ["6", "Opposition", "72", "Magnetic and polarising"],
          ["1 or 5", "Semisextile / quincunx", "48", "Drives need translation"],
        ],
      },
    },
    {
      title: "Using the twelve-sign table",
      paragraphs: [
        "The Mars table on this page is visible before you calculate. Find each person’s Mars sign, read drive and conflict, then run the pair comparison. The table is a reference. The score uses sign distance between the two computed Mars signs.",
        "Venus–Mars attraction is a different measurement: it uses both people’s Venus and Mars degrees and prints orbs in both directions. Open that tool when the question is chemistry rather than Mars-to-Mars drive.",
        "Birth time is optional. Mars rarely changes signs in a day. Add time if your birthday is a known Mars ingress date. The result cards print Mars degree and a retrograde badge. Degree is extra detail; the score itself uses the two Mars signs.",
      ],
    },
  ],
};
