import { MoonSignCompatibilityCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { moonSignEducation } from "./education";

export default function MoonSignCompatibilityPage() {
  return (
    <>
      <MoonSignCompatibilityCalculator />
      <ToolEducationFooter content={moonSignEducation} />
    </>
  );
}
