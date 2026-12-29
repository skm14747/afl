import { setRequestLocale } from "next-intl/server";
import { WetonJodohCalculator } from "./Calculator";
import { EducationalSections } from "@/components/education/EducationalSections";
import { wetonJodohEducation, wetonJodohEducationId } from "./education";
import { WetonMethodTables } from "./MethodTables";
import { LocaleEducation } from "./LocaleEducation";
import { getWetonCopy } from "./copy";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";

export default async function WetonJodohPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const copy = getWetonCopy(locale);

  return (
    <>
      <WetonJodohCalculator copy={copy} locale={locale} />
      <Container size="standard" className="pb-12 md:pb-16">
        {locale === "id" ? (
          <>
            <WetonMethodTables locale="id" />
            <LocaleEducation content={wetonJodohEducationId} />
          </>
        ) : (
          <>
            <WetonMethodTables locale="en" />
            <EducationalSections content={wetonJodohEducation} />
          </>
        )}
      </Container>
      <Footer />
    </>
  );
}
