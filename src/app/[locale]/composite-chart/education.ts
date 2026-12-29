import type { EducationalContent } from "@/components/education/EducationalSections";

export const compositeChartEducation: EducationalContent = {
  toolId: "composite-chart",
  howItWorks: {
    paragraphs: [
      "A composite chart places each planet at the shorter-arc midpoint of the two people’s tropical longitudes. Person A’s Venus at 10° Taurus and Person B’s Venus at 20° Taurus produce a composite Venus near 15° Taurus. The calculator does this for the Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn, and the outer planets, then draws the midpoint chart.",
      "After calculation the page prints the midpoint degrees, not only the wheel. Degree matters because a composite Venus at 1° and a composite Venus at 29° are different stories even in the same sign. Retrograde is marked when either natal planet was retrograde, following the engine’s composite rule: A retrograde OR B retrograde marks the composite body retrograde.",
      "The composite Ascendant is computed only when both natal charts have an Ascendant, which needs time and city for both people. Whole-sign houses then follow that composite Ascendant. This page does not compute a Midheaven. If you need angles beyond the Ascendant, this tool does not supply them. The composite chart object can also midpoint the North Node when both charts carry one, but the public table lists Sun through Pluto plus the Ascendant when available.",
      "The Davison chart is a different technique. It casts a real natal chart for the midpoint in time and the midpoint in place of the two births. The midpoint instant is the average of the two birth instants. Latitude is the average of the two latitudes. Longitude uses the shorter arc. The Davison appears only when both people have a birth time and a city. The composite is mathematical. The Davison is an actual sky at a midpoint instant.",
    ],
  },
  whatThisTellsYou: {
    points: [
      {
        heading: "Composite Sun",
        body: "The midpoint Sun describes the relationship’s identity — what the bond is about when both people are in it. Read sign and degree.",
      },
      {
        heading: "Composite Moon",
        body: "The midpoint Moon describes the emotional climate of the relationship. Without both birth times the natal Moons are noon estimates, so the composite Moon is approximate. The engine still marks composite moonUncertain as false; treat unknown-time Moons as estimates anyway.",
      },
      {
        heading: "Composite Venus and Mars",
        body: "Venus describes how the relationship enjoys and expresses affection. Mars describes how the relationship asserts and pursues. Degrees are listed with the signs.",
      },
      {
        heading: "Composite Ascendant",
        body: "When both Ascendants exist, their midpoint becomes the composite Ascendant and whole-sign houses follow. Without times and cities, houses stay off the chart. The composite Ascendant is not marked retrograde.",
      },
      {
        heading: "Davison versus composite",
        body: "Use the composite for midpoint symbolism. Use the Davison when you want a chart that corresponds to a real moment and place halfway between the births. The Davison column on the table appears only when that second chart can be cast.",
      },
    ],
  },
  astrologyBehindIt: {
    paragraphs: [
      "The midpoint composite was popularised in the twentieth century as a way to read the relationship as if it were a person. Synastry asks how A’s planets aspect B’s planets. The composite asks what chart the pair produces together.",
      "Shorter-arc midpoints matter near 0° Aries. A planet at 2° and a planet at 358° midpoint near 0°, not near 180°. The engine uses that shorter arc. The same shorter-arc rule is used for the Davison longitude.",
      "Because the composite is mathematical, some composite skies never occurred. That is acceptable for the technique. The Davison chart exists for readers who want a real horoscope.",
      "This site does not claim a composite Midheaven. Angles other than the Ascendant are not part of the current public table. Education on this page will not describe a Midheaven reading the calculator does not print.",
    ],
  },
  extraSections: [
    {
      title: "Reading the midpoint table",
      paragraphs: [
        "After calculation the table lists each composite body as degree and sign. Use the degree when you later compare a transit or a synastry contact to the composite. A composite Venus at 29° is about to change sign; a composite Venus at 1° has just entered. A ℞ mark means at least one natal planet was retrograde.",
        "If both Ascendants exist, the composite Ascendant row appears and whole-sign houses can be drawn. If either birth time or city is missing, that row stays off. The Davison column appears only when both charts can be timed and located.",
      ],
    },
    {
      title: "Inputs required for each output",
      table: {
        caption: "Composite versus Davison data rules on this page.",
        headers: ["Output", "Required from both people", "If missing"],
        rows: [
          ["Composite planets", "Birth dates", "Form will not calculate"],
          ["Composite Moon accuracy", "Birth times preferred", "Noon natal Moons; composite Moon approximate"],
          ["Composite Ascendant and houses", "Time and city", "Row and houses stay off"],
          ["Davison chart", "Time and city", "Note asks for both; composite still draws"],
          ["Midheaven", "Not computed", "Omitted on purpose"],
        ],
      },
    },
  ],
};
