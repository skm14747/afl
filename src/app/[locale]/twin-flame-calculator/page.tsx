import { TwinFlameCalculatorWidget } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { twinFlameEducation } from "./education";

export default function TwinFlameCalculatorPage() {
  return (
    <>
      <TwinFlameCalculatorWidget />
      <ToolEducationFooter content={twinFlameEducation} />
    </>
  );
}
