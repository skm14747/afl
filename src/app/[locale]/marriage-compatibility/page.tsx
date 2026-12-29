import { MarriageCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { marriageEducation } from "./education";

export default function MarriageCompatibilityPage() {
  return (
    <>
      <MarriageCompatibilityCalculator />
      <ToolEducationFooter content={marriageEducation} />
    </>
  );
}
