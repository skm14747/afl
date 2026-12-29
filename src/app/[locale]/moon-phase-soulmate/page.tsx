import { MoonPhaseSoulmateCalculator } from "./Calculator";
import { ToolEducationFooter } from "@/components/education/ToolEducationFooter";
import { moonPhaseSoulmateEducation } from "./education";

export default function MoonPhaseSoulmatePage() {
  return (
    <>
      <MoonPhaseSoulmateCalculator />
      <ToolEducationFooter content={moonPhaseSoulmateEducation} />
    </>
  );
}
