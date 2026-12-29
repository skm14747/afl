import { RelationshipPatternAnalyzerCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { relationshipPatternEducation } from "./education";

export default function RelationshipPatternAnalyzerPage() {
  return (
    <>
      <RelationshipPatternAnalyzerCalculator />
      <ToolEducationFooter content={relationshipPatternEducation} />
    </>
  );
}
