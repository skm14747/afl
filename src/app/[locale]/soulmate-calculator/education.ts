import type { EducationalContent } from "@/components/education/EducationalSections";

export const soulmateEducation: EducationalContent = {
  toolId: "soulmate-calculator",
  howItWorks: {
    paragraphs: [
      "This calculator is a one-person profile. You enter one birth date, optional time, and optional city. The engine builds a tropical natal chart and the page reads three placements: Venus (what you find attractive and how you give affection), Moon (what you need emotionally), and Mars (how you pursue and where desire is sparked).",
      "From those three signs the page lists attraction lines, emotional needs, nurturing style, partner qualities that match the Venus and Moon elements, and a short list of element-compatible signs. Compatible signs start with the Venus element and the Moon element. If Venus is Fire, Air is added; if Venus is Air, Fire is added; if Venus is Earth, Water is added; if Venus is Water, Earth is added. The list is then sliced to the first five signs in zodiac order. It also prints Sun, Moon, Venus, Mars, Jupiter, and Saturn signs as a compact planet strip. It does not take a second person’s chart. It does not compute a soulmate resonance score.",
      "If time is missing, planets use noon. The Moon card can show a time-sensitive flag when the Moon changed signs that day. Venus retrograde is badged when Venus was moving backward. The chart wheel appears when a chart has been calculated. Houses on that wheel appear only when both time and city are supplied.",
      "To compare two real charts, use Synastry Chart or Birth Chart Compatibility. Those tools need both birth dates. This page only describes the native’s own love pattern. Calling that a soulmate result would overclaim what the form actually does.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Venus: attraction and giving",
        body: "Venus in sign describes the qualities that draw you and the way you prefer to show care. The result quotes the Venus attraction and expression lines for your computed Venus sign.",
      },
      {
        heading: "Moon: emotional needs",
        body: "Moon in sign describes what makes you feel safe and how you nurture. A partner who cannot meet that need will feel wrong even if Sun signs look compatible.",
      },
      {
        heading: "Mars: pursuit and heat",
        body: "Mars in sign describes how you chase what you want and what physical energy appeals. The attraction list names Mars-sign qualities. Fire Mars pursues quickly. Earth Mars pursues slowly and through the senses.",
      },
      {
        heading: "Element affinity list",
        body: "The compatible-sign row is an element filter from your Venus and Moon elements, cut to five signs. It is a starting set whose tempo may feel familiar, not a destiny list and not a ranked search of living people.",
      },
      {
        heading: "Path to two-chart work",
        body: "Once you know your Venus, Moon, and Mars, enter both birth dates on Synastry Chart. That page measures actual contacts between two charts, including Venus–Mars and Moon–Moon orbs.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "Popular “soulmate calculator” searches often expect a two-person fate score. This tool answers a prior question: what does your own chart say you seek and need? Venus, Moon, and Mars are the personal planets most often used for that sketch.",
      "Traditional partnership astrology also uses the 7th house, its ruler, and synastry contacts. Those require a known Ascendant or a second chart. This page does not invent those factors in the profile narrative. If you add time and city, the wheel can show houses, but the love profile still centres on Venus, Moon, and Mars.",
      "The nodes, Pluto, and 12th-house overlays are sometimes discussed in karmic-relationship writing. They are not part of this calculator’s result. If a later tool implements them, that tool should say so. This page will not claim them.",
      "Astronomy-engine supplies tropical longitudes. Lahiri sidereal matching is a different system and lives on Kundli Matching. Keep Western profile work and Vedic marriage matching on their own pages.",
    ],
  },
  extraSections: [
    {
      title: "How the five affinity signs are chosen",
      paragraphs: [
        "Start with the Venus element and the Moon element. Add the complementary Venus element: Fire with Air, Earth with Water. Collect every zodiac sign whose element is in that set, then keep the first five in Aries-to-Pisces order. A Taurus Venus and Cancer Moon therefore keep Earth and Water signs, and the slice takes the first five of those.",
        "Mars element is used in the attraction copy. It is not added to the affinity set. Sun sign is not used in the affinity set either.",
      ],
    },
    {
      title: "What the one-person form collects",
      paragraphs: [
        "The form asks for one birthday. Time and city are optional. Without time, planets use noon and the Moon card can flag a cusp. The chart wheel still draws from the noon chart, without houses.",
        "Compatible signs on the result are an element filter from Venus and Moon, sliced to a short list. They are not a ranked soulmate search.",
        "Jupiter and Saturn appear in the planet strip as extra context. The profile narrative still centres on Venus, Moon, and Mars. When you have another person’s birth date, open Synastry Chart.",
      ],
    },
  ],
};
