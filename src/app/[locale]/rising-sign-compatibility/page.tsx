import { RisingSignCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { risingSignEducation } from "./education";

export default function RisingSignCompatibilityPage() {
  return (
    <>
      <RisingSignCompatibilityCalculator />
      <ToolEducationFooter content={risingSignEducation} />
    </>
  );
}
