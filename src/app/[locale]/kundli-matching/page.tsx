import { setRequestLocale } from "next-intl/server";
import { KundliMatchingCalculator } from "./Calculator";
import { EducationalSections } from "@/components/education/EducationalSections";
import { kundliMatchingEducation, kundliMatchingEducationHi } from "./education";
import { KundliMethodTables } from "./MethodTables";
import { LocaleEducation } from "./LocaleEducation";
import { getKundliCopy } from "./copy";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";

export default async function KundliMatchingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getKundliCopy(locale);

  return (
    <>
      <KundliMatchingCalculator copy={copy} locale={locale} />
      <Container size="standard" className="pb-12 md:pb-16">
        {locale === "hi" ? (
          <>
            <KundliMethodTables locale="hi" />
            <LocaleEducation content={kundliMatchingEducationHi} />
          </>
        ) : (
          <>
            <KundliMethodTables locale="en" />
            <EducationalSections content={kundliMatchingEducation} />
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
