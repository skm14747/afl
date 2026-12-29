import type { EducationalContent } from "@/components/education/EducationalSections";

export const relationshipNumerologyEducation: EducationalContent = {
  toolId: "relationship-numerology",
  howItWorks: {
    paragraphs: [
      "This calculator uses Life Path numbers only. Each birth date is written as YYYYMMDD. The eight digits are added. If the sum is greater than 9 and is not 11, 22, or 33, the digits of the sum are added again. The process repeats until a single digit or a master number remains. That is the same reduction implemented in calculateLifePathNumber.",
      "Example: 15 July 1990 is 19900715. 1+9+9+0+0+7+1+5 = 32. 3+2 = 5. The Life Path is 5. After you calculate, the page prints the actual digit steps for both dates, not only the final numbers.",
      "The two Life Path numbers are then compared with the pairing table stored in the calculator. Same numbers count as Strong. Listed Strong pairs score 82. Listed Moderate pairs score 62. Every other pair is Growth-Oriented and scores 45. The page shows that pairing table on first paint so the bands are inspectable.",
      "The form does not ask for names. Expression numbers, Heart’s Desire numbers, and a separate Relationship Number derived from names are not implemented. This page will not claim them. Names are a different numerology technique. Master numbers 11, 22, and 33 stay unreduced. The pairing lists only contain 1–9, so a master number paired with any different number falls through to Growth-Oriented unless the two Life Paths are identical.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Each Life Path",
        body: "The number carries a title and a short love paragraph: Leader, Diplomat, Creative, Builder, Explorer, Nurturer, Seeker, Achiever, Humanitarian, and the master numbers 11, 22, and 33.",
      },
      {
        heading: "The pairing band",
        body: "Strong, Moderate, or Growth-Oriented comes from the explicit pair lists in the calculator. The summary sentence names both numbers and the band. The printed scores 82, 62, and 45 are band constants, not a sliding compatibility percentage.",
      },
      {
        heading: "Master numbers",
        body: "11, 22, and 33 are not reduced further. A date that lands on 29 may reduce to 11 and stop. The reduction steps on the result show whether a master number appeared. Pairing a master number with a different Life Path is not in the Strong or Moderate lists.",
      },
      {
        heading: "What is not calculated",
        body: "No Destiny number, no Soul Urge, no name reduction, no combined relationship number. If you need those, this tool is the wrong page until they are built.",
      },
      {
        heading: "Alongside astrology",
        body: "Life Path is a date reduction. Sun sign is a solar longitude. They can rhyme and they can diverge. Use Love Compatibility or a chart tool when the question is astrological.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Numerology is a parallel symbolic system. Pythagoras is the usual Western ancestor named for digit symbolism. This site uses the common modern Life Path method: sum the birth-date digits and reduce, keeping master numbers.",
      "Because the input is only the date, the result is fully determined and easy to check by hand. That is why the result prints the YYYYMMDD steps. If the printed steps and the final number ever disagreed, the steps would be the audit trail.",
      "Pairing tables vary by author. This site’s table is the one in the calculator source. Publishing it on the page keeps the compatibility band from looking like a hidden oracle.",
      "Numerology does not use astronomy-engine. Tropical versus Lahiri does not apply. Kundli Matching is unrelated. Keep the systems labelled.",
    ],
  },
  extraSections: [
    {
      title: "How to audit a Life Path by hand",
      paragraphs: [
        "Write the date as YYYYMMDD. Add the eight digits. If the total is 10 or more and is not 11, 22, or 33, add those digits. Repeat until one digit or a master number remains. The result panel prints those steps for both people so you can check the calculator.",
        "The pairing table on this page lists Strong and Moderate pairs. Same numbers are Strong, including 11 with 11. Any pair that appears in neither list is Growth-Oriented. Master numbers are compared as 11, 22, or 33, not reduced to 2, 4, or 6, because the calculator keeps them. That also means 11–2 is not treated as 2–2.",
      ],
    },
    {
      title: "Band scores and pairing lists",
      table: {
        caption: "Band constants used after the pair lookup. Order of the two Life Paths does not matter.",
        headers: ["Band", "Score printed", "How a pair lands here"],
        rows: [
          ["Strong", "82", "Same number, or a pair in the Strong list"],
          ["Moderate", "62", "A pair in the Moderate list, and not already Strong"],
          ["Growth-Oriented", "45", "Any pair in neither list, including most master-number mixes"],
        ],
      },
    },
    {
      title: "Strong and Moderate pairs on this page",
      paragraphs: [
        "Strong: same number, plus 1–5, 1–7, 2–4, 2–6, 2–8, 3–5, 3–6, 3–9, 4–6, 4–8, 5–7, 5–9, 6–9, 7–9.",
        "Moderate: 1–2, 1–3, 1–9, 2–3, 2–7, 3–4, 3–7, 4–5, 4–7, 5–6, 5–8, 6–7, 6–8, 7–8, 8–9.",
        "Unlisted combinations such as 1–4, 1–6, 1–8, 2–5, 2–9, 3–8, and 4–9 are Growth-Oriented. The live pairing table on the calculator is the authority if this list and the table ever diverge.",
      ],
    },
  ],
};
