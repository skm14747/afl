import { ExCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { exCompatEducation } from "./education";

export default function ExCompatibilityPage() {
  return (
    <>
      <ExCompatibilityCalculator />
      <ToolEducationFooter content={exCompatEducation} />
    </>
  );
}
