import type { EducationalContent } from "@/components/education/EducationalSections";

export const moonSignEducation: EducationalContent = {
  toolId: "moon-sign-compatibility",
  howItWorks: {
    paragraphs: [
      "This calculator computes each person’s tropical Moon longitude from the birth date, using astronomy-engine. If a birth time is entered, that clock time is used. If time is blank, the engine defaults to noon and checks whether the Moon changed signs between 00:00 and 23:59. When it did, a cusp warning appears for that person. Keep that warning: the Moon moves about 12–14° a day and can change signs on the birthday.",
      "After both Moons are known, the page does two different jobs. First it scores the two Moon signs with getSignCompatibilityScore, the same sign-distance model used by Love Compatibility, and reports emotional, communication, nurturing, and long-term figures. The headline percentage on this page is the emotional dimension of that lookup, not the overall figure. Second it measures the actual angular separation of the two Moon longitudes and names the major aspect — conjunction, sextile, square, trine, or opposition — together with the orb in degrees. Sign scoring and degree aspects can disagree when one Moon sits near a sign boundary.",
      "Individual Moon-in-sign paragraphs describe emotional nature, needs, relationship style, and nurturing style for each person. Those paragraphs follow the sign. The aspect name and orb follow the degrees. Read both. A Taurus Moon and a Virgo Moon can form a trine by sign even when the exact longitudes sit outside a tight orb, and the reverse can happen near a cusp.",
      "Birth city is not required for Moon sign. The Moon’s ecliptic longitude does not depend on the local horizon. Everything runs in the browser.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Moon sign for each person",
        body: "The Moon describes emotional tempo, security, and instinctive reaction. The result shows the sign and the degree inside the sign for Person A and Person B.",
      },
      {
        heading: "Moon–Moon aspect and orb",
        body: "The aspect is computed from longitudes, not only from sign names. The orb is how many degrees the pair sits away from the exact aspect angle. Tighter orbs are read as stronger contacts. If no major aspect falls inside the standard orb, the page says so and still prints the separation.",
      },
      {
        heading: "Cusp warning",
        body: "If either Moon could be in an adjacent sign because time is unknown, the warning stays visible. Recalculate with a birth time before treating the sign score as settled.",
      },
      {
        heading: "Emotional fit versus Sun signs",
        body: "Two people can have easy Sun signs and difficult Moons, or the reverse. Moon compatibility is the daily-life layer: how each person seeks comfort when stressed. The nurturing category on this page reuses the values score from the sign lookup.",
      },
      {
        heading: "Where this sits among tools",
        body: "Moon Phase Soulmate compares birth lunar phases, not Moon signs. Synastry Chart lists every Moon contact, including Moon to Venus and Moon to Saturn, with orbs.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "In traditional astrology the Moon is the luminary of the inner life: habit, memory, nourishment, and the felt sense of safety. Sign describes temperament. Degree lets you measure aspects. House, which this tool does not compute, would describe the life area if time and city were supplied.",
      "Major aspect orbs used across the Western tools on this site are conjunction 8°, sextile 6°, square 7°, trine 8°, and opposition 8°. The Moon–Moon line on this page uses those same windows so the number matches Synastry Chart.",
      "A Moon–Moon conjunction means similar emotional weather. A trine often means the same element and an easy understanding. A square means the same modality with different elements, so both people react at a similar pace but want different kinds of comfort. An opposition can feel magnetic and complementary.",
      "Noon is the default when time is unknown. That is an estimate, not a claim that the person was born at noon. The cusp check is what keeps the estimate honest.",
    ],
  },
  extraSections: [
    {
      title: "Major aspect windows used for Moon–Moon",
      table: {
        caption: "The same major orbs used by synastry on this site.",
        headers: ["Aspect", "Exact angle", "Orb"],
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
      title: "Sign score versus degree aspect",
      paragraphs: [
        "The sign score uses Moon-sign distance, then adds +5 for the same element or +3 for Fire–Air or Earth–Water. The headline number is the emotional column of that lookup. Trine Moon signs start at emotional 90 before the element bonus. Square Moon signs start at emotional 48.",
        "The degree aspect ignores sign names. Two Moons at 29° Aries and 1° Leo are 92° apart: a square by sign distance, but the exact longitudes may sit outside the 7° square orb, in which case the page prints “No major aspect” and the raw separation. Read both lines before you argue with either.",
        "This page does not compute Moon houses, Moon–Venus contacts, or Moon phase. Those live on Synastry Chart and Moon Phase Soulmate.",
      ],
    },
  ],
};
