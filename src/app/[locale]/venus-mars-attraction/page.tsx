import { VenusMarsAttractionCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { venusMarsEducation } from "./education";

export default function VenusMarsAttractionPage() {
  return (
    <>
      <VenusMarsAttractionCalculator />
      <ToolEducationFooter content={venusMarsEducation} />
    </>
  );
}
