import type { EducationalContent } from "@/components/education/EducationalSections";

export const moonPhaseSoulmateEducation: EducationalContent = {
  toolId: "moon-phase-soulmate",
  howItWorks: {
    paragraphs: [
      "This calculator takes two birth dates and computes the Moon’s phase at noon UTC on each date. Phase here means elongation: the angular distance of the Moon ahead of the Sun, from 0° at New Moon to 180° at Full Moon and back to 360°. Astronomy-engine supplies both longitudes. The elongation is mapped to one of eight named phases in 45° slices, with New Moon spanning 0–22.5° and wrapping 337.5–360°.",
      "The two phases are then compared. The shorter angular gap between the two elongations is measured on the 360° cycle. A gap near 180° means the moons sit on opposite sides of the cycle: one lit where the other is dark. That is the complement rule behind the viral “moon phase soulmate” idea. The score is 100 × (gap / 180), rounded, so opposite phases score 100 and identical phases score 0.",
      "Bands follow the gap. About 157.5° or more is labelled Soulmate Match. 112.5–157.5° is Strong Complement. 67.5–112.5° is Balanced Pair. Below 67.5° is Kindred Phase. Kindred phases are similar, not “worse.” They overlap rather than complete each other.",
      "Birth time is not collected. The phase usually holds across a birthday, but on days when the Moon changes phase the noon sample can sit on either side of a boundary. This tool does not compute Moon signs. For Moon-sign emotional comparison, use Moon Sign Compatibility.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Both named phases",
        body: "After calculation the page names Person A’s phase and Person B’s phase, with illumination from astronomy-engine. The first HTML on this page already states the complement rule and the four classic opposite pairs, so the method is visible before you calculate.",
      },
      {
        heading: "The complement rule",
        body: "New Moon complements Full Moon. Waxing Crescent complements Waning Gibbous. First Quarter complements Last Quarter. Waxing Gibbous complements Waning Crescent. The calculator uses the continuous elongation gap, not only those four labels.",
      },
      {
        heading: "Score versus astrology",
        body: "The score is an astronomical fit of two phase angles. It is not classical synastry. Traditional relationship astrology uses Moon signs and Moon aspects, which this page does not compute.",
      },
      {
        heading: "Kindred versus complementary",
        body: "A low score means similar phases. Similar emotional rhythm can feel immediately familiar. A high score means complementary phases. Neither result is a compatibility verdict for a whole relationship.",
      },
      {
        heading: "Next step",
        body: "If the phase story is interesting, compute both Moon signs and the Moon–Moon aspect orb. Phase and sign are different measurements of the same Moon.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Dane Rudhyar’s lunation cycle treated the eight phases as stages of a process, from seed (New Moon) to fulfilment (Full Moon) and release. The viral soulmate trend borrows the visual of two moon discs that complete a full circle. This calculator implements the astronomy of that visual.",
      "Phase is Sun–Moon elongation. Sign is the Moon’s zodiac longitude. Two people can share a phase and have different Moon signs, or share a Moon sign and have drifted into neighbouring phases if they were born days apart. Do not collapse the two ideas.",
      "Noon UTC is the sample instant. The site uses noon as a default when time is unknown. Because only the date is asked here, every result is a noon sample. That is stated so the number is reproducible.",
      "The tool does not predict meetings, reunions, or fate. It names two phases and reports how close they are to opposite. Interpretation beyond that belongs to the reader.",
    ],
  },
  extraSections: [
    {
      title: "Classic complement pairs",
      table: {
        caption: "Named opposites on the eight-phase cycle. The calculator still scores the exact elongation gap.",
        headers: ["Phase A", "Complement", "Visual idea"],
        rows: [
          ["New Moon", "Full Moon", "Dark disc and bright disc"],
          ["Waxing Crescent", "Waning Gibbous", "Growing sliver and releasing light"],
          ["First Quarter", "Last Quarter", "Half lit from opposite sides"],
          ["Waxing Gibbous", "Waning Crescent", "Almost full and almost new"],
        ],
      },
    },
    {
      title: "Phase name windows and score bands",
      paragraphs: [
        "Named phases use 45° windows centred on the classical stations. The score ignores the names and uses the raw elongation gap.",
      ],
      table: {
        caption: "Elongation windows for the eight names, then the four score bands.",
        headers: ["Item", "Range", "What it means"],
        rows: [
          ["New Moon", "0–22.5° and 337.5–360°", "Dark disc; cycle start"],
          ["Waxing Crescent", "22.5–67.5°", "First sliver of light"],
          ["First Quarter", "67.5–112.5°", "Half lit, growing"],
          ["Waxing Gibbous", "112.5–157.5°", "Almost full"],
          ["Full Moon", "157.5–202.5°", "Bright disc"],
          ["Waning Gibbous", "202.5–247.5°", "Light releasing"],
          ["Last Quarter", "247.5–292.5°", "Half lit, shrinking"],
          ["Waning Crescent", "292.5–337.5°", "Last sliver"],
          ["Soulmate Match", "gap ≥ 157.5°", "Nearly opposite phases"],
          ["Strong Complement", "gap 112.5–157.5°", "Different sides of the cycle"],
          ["Balanced Pair", "gap 67.5–112.5°", "Moderate gap"],
          ["Kindred Phase", "gap < 67.5°", "Similar phases; low score"],
        ],
      },
    },
  ],
};
