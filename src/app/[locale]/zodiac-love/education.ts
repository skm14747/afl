import type { EducationalContent } from "@/components/education/EducationalSections";

export const zodiacLoveEducation: EducationalContent = {
  toolId: "zodiac-love",
  howItWorks: {
    paragraphs: [
      "This page is a Sun-sign love guide. All twelve profiles are in the HTML on first paint, each under its own heading, so a crawler or a reader without JavaScript can open Aries in Love through Pisces in Love. The sign buttons are an interactive shortcut to the same profiles. They are not the only copy of the content.",
      "Each profile states the sign’s dates, element, modality, and traditional ruler, then a love paragraph, strengths, growth areas, and a short list of signs that often match well. Venus-in-sign lines for love style, attraction, expression, and needs appear in the interactive panel after a sign is selected. Those Venus lines treat the selected sign as if it were Venus, which is a teaching overlay. Your actual Venus sign needs a birth date on Venus Sign Calculator.",
      "This is not a two-person calculator. For a scored pair, use Love Compatibility. For Venus as a birth placement, use Venus Sign Calculator. For emotional needs, use Moon Sign Compatibility.",
      "FAQ answers sit on this page with FAQ structured data. They cover what a Sun-sign love profile can and cannot say, why Venus may differ from the Sun sign, and how to go from a profile to a pair reading.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Love style by sign",
        body: "Fire signs tend to pursue visibly. Earth signs tend to show care through steadiness. Air signs tend to bond through talk. Water signs tend to bond through emotional presence. Each article names the sign’s own pattern rather than only the element.",
      },
      {
        heading: "Strengths and growth areas",
        body: "Every sign has gifts and blind spots. Leo’s warmth can become a need for centre stage. Virgo’s care can become criticism. The profile names both.",
      },
      {
        heading: "Best-match lists",
        body: "The suggested signs are traditional elemental and polarity matches, not a prohibition list. Aries lists Leo, Sagittarius, and Libra. Taurus lists Virgo, Capricorn, and Cancer. A square or opposition pair can still work. Use the pair pages for a specific combination.",
      },
      {
        heading: "Sun sign versus Venus sign",
        body: "Your Sun sign is identity. Your Venus sign is affection style. Venus stays within about 48° of the Sun, so Venus is usually the Sun sign or a neighbouring sign. If the Sun profile feels slightly off, compute Venus from a birth date.",
      },
      {
        heading: "How to use the twelve headings",
        body: "Jump to your sign’s heading, read the profile, then open Love Compatibility with a second sign if you have a partner in mind.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Sun-sign love writing is the most searched layer of relationship astrology. It works as a shared language. It fails when people treat it as a full chart. This page stays honest about that limit.",
      "Rulership still informs the profiles. Mars-ruled Aries loves directly. Venus-ruled Taurus and Libra love through pleasure and partnership. Saturn-ruled Capricorn loves through commitment over time. Scorpio lists Pluto and Mars. Aquarius lists Uranus and Saturn. Pisces lists Neptune and Jupiter.",
      "Modality changes the pace of love. Cardinal signs initiate. Fixed signs persist. Mutable signs adapt. Two Fixed lovers may stay loyal and also stuck.",
      "The twelve headings exist so the guide is a real document, not a widget that only reveals text after a click. Interactive selection is extra. Date ranges on this page are the conventional tropical Sun-sign windows, not a personal ephemeris.",
    ],
  },
  extraSections: [
    {
      title: "Twelve Sun signs: element, modality, ruler, dates",
      paragraphs: [
        "The table is the skeleton under every profile heading. Love paragraphs, strengths, and best-match lists sit in the twelve articles above this footer.",
      ],
      table: {
        caption: "Sun-sign facts printed on each profile heading.",
        headers: ["Sign", "Dates", "Element", "Modality", "Ruler on this page"],
        rows: [
          ["Aries", "Mar 21 – Apr 19", "Fire", "Cardinal", "Mars"],
          ["Taurus", "Apr 20 – May 20", "Earth", "Fixed", "Venus"],
          ["Gemini", "May 21 – Jun 20", "Air", "Mutable", "Mercury"],
          ["Cancer", "Jun 21 – Jul 22", "Water", "Cardinal", "Moon"],
          ["Leo", "Jul 23 – Aug 22", "Fire", "Fixed", "Sun"],
          ["Virgo", "Aug 23 – Sep 22", "Earth", "Mutable", "Mercury"],
          ["Libra", "Sep 23 – Oct 22", "Air", "Cardinal", "Venus"],
          ["Scorpio", "Oct 23 – Nov 21", "Water", "Fixed", "Pluto/Mars"],
          ["Sagittarius", "Nov 22 – Dec 21", "Fire", "Mutable", "Jupiter"],
          ["Capricorn", "Dec 22 – Jan 19", "Earth", "Cardinal", "Saturn"],
          ["Aquarius", "Jan 20 – Feb 18", "Air", "Fixed", "Uranus/Saturn"],
          ["Pisces", "Feb 19 – Mar 20", "Water", "Mutable", "Neptune/Jupiter"],
        ],
      },
    },
    {
      title: "From a profile to a pair",
      paragraphs: [
        "Read your sign’s heading, then a partner’s heading. Note element and modality. Then open Love Compatibility if you want the sign-distance score. That calculator is still Sun signs only, and its percentage uses a lookup table, not the 40/60 blend on the compatibility hub.",
        "Best-match lists on each article are traditional suggestions. They are not bans. Square and opposition pairs still have pair pages.",
        "This guide does not take a birth date. Venus Sign Calculator and Moon Sign Compatibility do, once you want placements beyond the Sun sign. The interactive Venus lines on this page assume Venus in the selected Sun sign. Confirm the real Venus sign with a birthday.",
      ],
    },
  ],
};
