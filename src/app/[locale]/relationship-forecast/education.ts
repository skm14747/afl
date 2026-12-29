import type { EducationalContent } from "@/components/education/EducationalSections";

export const relationshipForecastEducation: EducationalContent = {
  toolId: "relationship-forecast",
  howItWorks: {
    paragraphs: [
      "This forecast has two layers. First it scores the present synastry of two tropical charts with calculateChartCompatibility and prints the composite Sun, Moon, and Venus signs. It also shows the three tightest present synastry contacts. Second it walks the next twelve calendar months and, for each month, finds the tightest major transit from Venus, Mars, Jupiter, or Saturn to the composite Sun, Moon, Venus, Mars, Saturn, or Jupiter.",
      "Each day of the month is sampled at noon UTC. A month appears only when such a transit falls inside the usual major orb. Empty months stay empty. If two contacts share the same orb, the slower planet wins: Saturn, then Jupiter, then Mars, then Venus. Each window names the peak date, the transiting planet, the aspect, the composite target, the orb, and a theme: attraction, emotional weather, commitment, tension, or ease. These are planning markers, not a probability of marriage or breakup.",
      "Theme rules follow the engine: a challenging transit involving Saturn is labelled commitment. Any other challenging transit is tension. A harmonious or conjunction transit involving Jupiter is ease, because the Jupiter check runs after the challenging checks. A remaining transit to the composite Moon is emotional. Everything else, including a Saturn conjunction, is labelled attraction. Conjunctions are stored as neutral, not challenging.",
      "Uranus, Neptune, and Pluto are not part of this timeline. The engine’s forecast list is Venus, Mars, Jupiter, and Saturn only. Copy that mentioned the outer planets was describing a forecast this page does not run. If either birth time is missing, the composite Moon is a noon estimate, houses are left out, and the months are labelled approximate. Transits still calculate. All of this runs in the browser.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "The present score",
        body: "The percentage describes how the two natal charts meet now. It is the same compatibility model used on Birth Chart Compatibility: harmony ratio plus Venus–Mars, Moon, Mercury, and Sun bonuses. It is not the forecast.",
      },
      {
        heading: "Dated windows",
        body: "Each listed month has a peak date. That date is the day the chosen transit is tightest at the noon sample. Use it as a theme marker for conversations, not as an event guarantee.",
      },
      {
        heading: "Which transits count",
        body: "Venus often colours attraction and ease. Mars colours heat and friction. Jupiter colours room to grow. Saturn colours tests and commitment checks. Only those four transiting planets are scanned.",
      },
      {
        heading: "Composite targets",
        body: "The transits are measured to the composite chart, the midpoint chart of the relationship. Composite Chart is the page that prints those midpoint degrees. Outer composite planets are not forecast targets.",
      },
      {
        heading: "Approximate months",
        body: "Without both birth times, treat Moon-related windows as softer. Saturn and Jupiter windows to the composite Sun or Venus are usually more stable.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Transit astrology watches moving planets against a chart. In relationship work the composite is a common target because it represents the pair. A Saturn transit to composite Venus is traditionally a seriousness or testing period. A Jupiter transit can coincide with more ease or opportunity.",
      "Fast transits of the Moon and Mercury are left out because they would fill every month with short noise. The forecast is a monthly digest of slower, still-personal transits.",
      "Outer planets move slowly and can aspect a composite point for a long time. They are omitted here so the twelve-month list stays tied to the four planets the code actually scans.",
      "Weather is not fate. The same Saturn transit can coincide with a serious talk, a delay, or a commitment, depending on the people. The page says that in the FAQ and in the hero copy.",
    ],
  },
  extraSections: [
    {
      title: "Forecast scan rules",
      table: {
        headers: ["Item", "Rule"],
        rows: [
          ["Transiting planets", "Venus, Mars, Jupiter, Saturn"],
          ["Composite targets", "Sun, Moon, Venus, Mars, Saturn, Jupiter"],
          ["Aspects", "Conjunction, sextile, square, trine, opposition"],
          ["Sample instant", "Noon UTC on each day of the month"],
          ["Tie break", "Tighter orb first; if tied, Saturn > Jupiter > Mars > Venus"],
          ["Window", "Next 12 calendar months from the current month"],
          ["Omitted", "Uranus, Neptune, Pluto, transiting Moon, empty months"],
        ],
      },
    },
    {
      title: "How a month’s theme is labelled",
      table: {
        caption: "forecastTheme in the engine. Only the winning transit of the month is labelled.",
        headers: ["Condition", "Theme shown"],
        rows: [
          ["Challenging aspect and Saturn involved", "Commitment"],
          ["Any other challenging aspect", "Tension"],
          ["Jupiter involved, and not already labelled challenging", "Ease"],
          ["Composite Moon target, after the checks above", "Emotional"],
          ["Everything else, including Saturn conjunctions", "Attraction"],
        ],
      },
    },
  ],
};
