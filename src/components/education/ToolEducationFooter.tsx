import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import {
  EducationalSections,
  type EducationalContent,
} from "@/components/education/EducationalSections";

export function ToolEducationFooter({
  content,
}: {
  content: EducationalContent;
}) {
  return (
    <>
      <Container size="standard" className="pb-12 md:pb-16">
        <EducationalSections content={content} />
      </Container>
      <Footer />
    </>
  );
}
