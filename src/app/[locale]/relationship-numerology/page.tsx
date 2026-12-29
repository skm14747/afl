import { RelationshipNumerologyCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { relationshipNumerologyEducation } from "./education";

export default function RelationshipNumerologyPage() {
  return (
    <>
      <RelationshipNumerologyCalculator />
      <ToolEducationFooter content={relationshipNumerologyEducation} />
    </>
  );
}
