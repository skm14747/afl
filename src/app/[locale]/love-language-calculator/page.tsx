import { LoveLanguageCalculatorWidget } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { loveLanguageEducation } from "./education";

export default function LoveLanguageCalculatorPage() {
  return (
    <>
      <LoveLanguageCalculatorWidget />
      <ToolEducationFooter content={loveLanguageEducation} />
    </>
  );
}
