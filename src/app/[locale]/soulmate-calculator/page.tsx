import { SoulmateCalculatorWidget } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { soulmateEducation } from "./education";

export default function SoulmateCalculatorPage() {
  return (
    <>
      <SoulmateCalculatorWidget />
      <ToolEducationFooter content={soulmateEducation} />
    </>
  );
}
