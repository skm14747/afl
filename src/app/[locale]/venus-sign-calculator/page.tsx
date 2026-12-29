import { VenusSignCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { venusSignEducation } from "./education";

export default function VenusSignCalculatorPage() {
  return (
    <>
      <VenusSignCalculator />
      <ToolEducationFooter content={venusSignEducation} />
    </>
  );
}
