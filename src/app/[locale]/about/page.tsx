import { MainHeader } from "@/components/layout/MainHeader";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/layout/Container";
import { toolMetadata } from "@/lib/seo";
import { Link } from "@/i18n/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return toolMetadata({
    title: "About — How Our Calculators Work",
    description:
      "How AstrologyForLove calculators work: noon default when time is unknown, major aspect orbs, tropical zodiac for Western tools, Lahiri sidereal for kundli matching, and which tool to open for each question.",
    ogTitle: "About AstrologyForLove — Calculation Methodology",
    ogDescription:
      "Noon default, orbs, tropical versus Lahiri, unknown birth time, and tool routing.",
    href: "/about",
    locale,
  });
}

const h2Style = {
  fontFamily: "var(--font-display)",
  fontSize: "var(--text-h3)",
  fontWeight: 500,
} as const;

export default function AboutPage() {
  return (
    <>
      <MainHeader />
      <main id="main-content" className="flex-1 pt-[60px]">
        <Container size="standard" className="py-16 max-w-2xl">
          <h1
            className="mb-6"
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "var(--text-h1)",
              fontWeight: 500,
            }}
          >
            How Our Calculators Work
          </h1>
          <div className="space-y-6 text-[var(--color-fg)] leading-relaxed">
            <p>
              Chart calculators on AstrologyForLove compute planetary positions
              in your browser with astronomy-engine. Birth data is not sent to a
              server. Love Compatibility is the exception that proves the rule:
              it compares two Sun signs and never calls the ephemeris.
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Ephemeris library
            </h2>
            <p>
              Planetary longitudes for date-based tools are calculated with{" "}
              <a
                href="https://github.com/cosinekitty/astronomy"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--color-primary)]"
              >
                astronomy-engine
              </a>
              , an open-source library by Don Cross. The library runs in
              JavaScript. You can check a longitude against{" "}
              <a
                href="https://ssd.jpl.nasa.gov/horizons/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline text-[var(--color-primary)]"
              >
                JPL Horizons
              </a>
              .
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Noon default when birth time is unknown
            </h2>
            <p>
              If a form accepts an optional time and you leave it blank, planet
              positions are computed at noon on the birth date. Noon is a
              conventional midpoint, not a claim that the person was born at
              noon. The Moon moves about 12–14° a day, so Moon sign can be
              wrong on a cusp day. Those tools flag the Moon when it changed
              signs between 00:00 and 23:59. Venus Sign Calculator also checks
              Venus at 00:00 and 23:59 and flags a sign change.
            </p>
            <p>
              Rising Sign Compatibility does not use the noon default. It
              requires birth time and a city for both people, because the
              Ascendant needs the local horizon.
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Unknown time: what still works
            </h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>Sun, Venus, Mars, Jupiter, and Saturn signs are usually stable from the date.</li>
              <li>The Moon may be uncertain; look for the cusp warning.</li>
              <li>Houses, the Ascendant, and house overlays stay off without time and city.</li>
              <li>Synastry aspect grids can still run on noon charts, with those limits.</li>
            </ul>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Major aspect orbs
            </h2>
            <p>
              Western chart tools on this site use the same major orbs:
              conjunction 8°, sextile 6°, square 7°, trine 8°, and opposition
              8°. The orb printed on a result is the distance from the exact
              angle. A 0.5° contact is tighter than a 7° contact of the same
              type. Sign-only tools such as Love Compatibility do not use
              degree orbs, because they never compute degrees.
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Western tools — tropical zodiac
            </h2>
            <p>
              Love Compatibility, Venus Sign, Moon Sign, Synastry, Composite,
              Marriage Compatibility, and the other Western tools use the{" "}
              <strong>tropical zodiac</strong>, where 0° Aries is the March
              equinox point. Compatibility scores on chart tools are
              product-specific weighted models. They combine aspects and
              selected planet pairs. Scores are structured readings, not
              predictions.
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Kundli Matching — Lahiri sidereal zodiac
            </h2>
            <p>
              The Kundli Matching tool uses the{" "}
              <strong>Lahiri (Chitrapaksha) ayanamsa</strong> to convert
              tropical longitudes to sidereal positions. A tropical Venus and a
              sidereal Venus can sit in different signs. Do not mix a Western
              percentage with a guna score. The tool calculates:
            </p>
            <ul className="list-disc pl-6 space-y-1">
              <li>
                <strong>Ashtakoota (36 Guna)</strong> — eight compatibility
                factors scored from both Moon nakshatras
              </li>
              <li>
                <strong>Mangal Dosha</strong> — Mars placement in the 1st, 2nd,
                4th, 7th, 8th, or 12th house from the Lagna, Moon, or Venus
              </li>
              <li>
                <strong>Ten Poruthams</strong> — Tamil marriage compatibility
                checks
              </li>
            </ul>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Which tool to open
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>
                Two Sun signs only:{" "}
                <Link href="/love-compatibility" className="underline text-[var(--color-primary)]">
                  Love Compatibility
                </Link>
                , then the pair page.
              </li>
              <li>
                Wheel and aspect grid:{" "}
                <Link href="/synastry-chart" className="underline text-[var(--color-primary)]">
                  Synastry Chart
                </Link>
                . Scored full-chart reading:{" "}
                <Link href="/birth-chart-compatibility" className="underline text-[var(--color-primary)]">
                  Birth Chart Compatibility
                </Link>
                .
              </li>
              <li>
                One-person love profile:{" "}
                <Link href="/soulmate-calculator" className="underline text-[var(--color-primary)]">
                  Soulmate Calculator
                </Link>{" "}
                (Venus, Moon, Mars). Then compare two charts on Synastry.
              </li>
              <li>
                Western long-term partnership:{" "}
                <Link href="/marriage-compatibility" className="underline text-[var(--color-primary)]">
                  Marriage Compatibility
                </Link>
                . Indian matching:{" "}
                <Link href="/kundli-matching" className="underline text-[var(--color-primary)]">
                  Kundli Matching
                </Link>
                .
              </li>
              <li>
                Midpoint relationship chart:{" "}
                <Link href="/composite-chart" className="underline text-[var(--color-primary)]">
                  Composite Chart
                </Link>
                . Dated 12-month Venus/Mars/Jupiter/Saturn windows:{" "}
                <Link href="/relationship-forecast" className="underline text-[var(--color-primary)]">
                  Relationship Forecast
                </Link>
                .
              </li>
              <li>
                Life Path numbers from dates only:{" "}
                <Link href="/relationship-numerology" className="underline text-[var(--color-primary)]">
                  Relationship Numerology
                </Link>
                .
              </li>
            </ul>

            <h2 className="mt-10 mb-3" style={h2Style}>
              Relationship Numerology
            </h2>
            <p>
              The numerology tool sums the digits of YYYYMMDD and reduces to a
              single digit or master number 11, 22, or 33. It compares two Life
              Path numbers. It does not calculate name numbers.
            </p>

            <h2 className="mt-10 mb-3" style={h2Style}>
              What these tools are not
            </h2>
            <p>
              These calculators are interpretive tools based on astrological or
              numerological tradition. They do not predict relationship
              outcomes, reunions, or twin-flame status. Planetary positions on
              chart tools are astronomical measurements. The interpretations
              are one framework for reading those positions.
            </p>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
