import { LoveCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { loveCompatEducation } from "./education";

export default function LoveCompatibilityPage() {
  return (
    <>
      <LoveCompatibilityCalculator />
      <ToolEducationFooter content={loveCompatEducation} />
    </>
  );
}
