import { RelationshipForecastCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { relationshipForecastEducation } from "./education";

export default function RelationshipForecastPage() {
  return (
    <>
      <RelationshipForecastCalculator />
      <ToolEducationFooter content={relationshipForecastEducation} />
    </>
  );
}
