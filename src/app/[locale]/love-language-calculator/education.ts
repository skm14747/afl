import type { EducationalContent } from "@/components/education/EducationalSections";

export const loveLanguageEducation: EducationalContent = {
  toolId: "love-language-calculator",
  howItWorks: {
    paragraphs: [
      "This calculator is a one-person profile. You enter one birth date and optional time. The engine computes Venus, Moon, and Mars signs. Venus is mapped to how you give love. The Moon is mapped to how you need to receive love. Mars colours how you pursue. The form does not ask for a partner’s birthday or a city.",
      "Five dimensions are scored: words of affirmation, physical touch, gifts, acts of service, and quality time. Each sign carries integer weights from 0 to 10 for those dimensions. The blended spectrum uses Venus 40%, Moon 40%, and Mars 20%. The raw blend is multiplied by 10 and rounded to a 0–100 bar. Primary giving comes from Venus weights alone. Primary receiving comes from Moon weights alone. If two Venus dimensions tie, the first dimension in the engine’s list wins. That split is the point of the tool: people often give in one language and need another.",
      "The result badges Venus as Giving, Moon as Receiving, and Mars as Desire. An element-style paragraph follows the Venus element. If time is missing, noon is used. Venus and Mars are usually reliable from the date. The Moon can be uncertain on a cusp day, and the page says so.",
      "There is no partner comparison on this page. Copy that promised a two-person love-language match was describing a feature the form does not have. To compare two people, compute each profile, then use Moon Sign Compatibility or Synastry Chart.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Giving language from Venus",
        body: "Your default way of showing care follows Venus in sign. Gemini Venus weights words of affirmation at 10. Virgo Venus weights acts of service at 10. The giving line on the result uses the Venus-weighted primary dimension.",
      },
      {
        heading: "Receiving language from the Moon",
        body: "What makes you feel loved follows the Moon. A person can give gifts easily and still need quality time to feel secure. The receiving line uses the Moon-weighted primary dimension. If the Moon is uncertain, treat receiving as provisional.",
      },
      {
        heading: "Desire overlay from Mars",
        body: "Mars describes pursuit, not the five-language quiz itself. The desire paragraph is the Mars-in-sign expression style. Mars also contributes 20% of each blended bar.",
      },
      {
        heading: "The spectrum",
        body: "The five bars are the weighted blend, sorted highest first. The top bar is labelled primary. Read giving and receiving separately even if the blended primary looks tidy. A high blended bar can hide a Venus–Moon split.",
      },
      {
        heading: "Not a clinical quiz",
        body: "Gary Chapman’s love languages are a counselling framework. This page maps chart signs onto that vocabulary. It is not a validated psychometric test.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Venus and the Moon split affection in traditional astrology: Venus is how you charm and value; the Moon is how you need to be held. Mapping that split onto giving versus receiving is an interpretive bridge, not an ancient doctrine.",
      "Element still matters. Earth placements often lean toward tangible care. Air placements often lean toward words and shared time. Fire placements often lean toward visible enthusiasm. Water placements often lean toward emotional presence. The weight table encodes those tendencies per sign, not only per element. Taurus and Virgo are both Earth, but Taurus weights touch and gifts while Virgo weights service.",
      "Because this is one chart, the useful next conversation is with a real partner: do you give what they need, and do they give what you need? A second chart helps, but the first insight is already in the Venus–Moon split.",
      "Birth time mainly protects the Moon sign. If the Moon is uncertain, treat the receiving language as provisional. City is unused because houses are not part of this model.",
    ],
  },
  extraSections: [
    {
      title: "Highest weights in the sign table",
      paragraphs: [
        "Each sign has five weights. The table lists the top dimension for that sign, which is what Venus or the Moon would choose as a primary if that sign is the Venus or Moon sign. Ties keep the earlier dimension in this order: words, touch, gifts, service, quality time.",
      ],
      table: {
        caption: "Peak love-language weight by sign. Full weights live in SIGN_LOVE_LANGUAGE_WEIGHTS.",
        headers: ["Sign", "Peak dimension", "Peak weight"],
        rows: [
          ["Aries", "Physical touch", "8"],
          ["Taurus", "Physical touch", "9"],
          ["Gemini", "Words of affirmation", "10"],
          ["Cancer", "Quality time", "9"],
          ["Leo", "Words of affirmation", "9"],
          ["Virgo", "Acts of service", "10"],
          ["Libra", "Words / quality time", "8 / 8"],
          ["Scorpio", "Physical touch", "9"],
          ["Sagittarius", "Quality time", "9"],
          ["Capricorn", "Acts of service", "9"],
          ["Aquarius", "Quality time", "8"],
          ["Pisces", "Quality time", "9"],
        ],
      },
    },
    {
      title: "Giving versus receiving on the result",
      paragraphs: [
        "The result badges Venus as Giving and Moon as Receiving. Those two primaries can differ. A Gemini Venus may give words while a Taurus Moon needs touch. The blended spectrum is a third view: Venus 40%, Moon 40%, Mars 20%.",
        "This form collects one birthday. It does not compare you with a partner. If you want a second profile, run the calculator again with the other person’s date, then talk about the two receiving languages.",
        "Mars also supplies the desire paragraph. That paragraph is not a sixth love language. If the Moon is uncertain, rerun with a birth time before you treat the receiving language as settled.",
      ],
    },
  ],
};
