import { BirthChartCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { birthChartCompatEducation } from "./education";

export default function BirthChartCompatibilityPage() {
  return (
    <>
      <BirthChartCompatibilityCalculator />
      <ToolEducationFooter content={birthChartCompatEducation} />
    </>
  );
}
