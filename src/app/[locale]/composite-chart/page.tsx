import { CompositeChartCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { compositeChartEducation } from "./education";

export default function CompositeChartPage() {
  return (
    <>
      <CompositeChartCalculator />
      <ToolEducationFooter content={compositeChartEducation} />
    </>
  );
}
