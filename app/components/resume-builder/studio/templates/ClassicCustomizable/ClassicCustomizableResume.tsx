import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import ClassicVariantOne from "./ClassicVariantOne";
import ClassicVariantTwo from "./ClassicVariantTwo";
import ClassicVariantThree from "./ClassicVariantThree";
import ClassicVariantFour from "./ClassicVariantFour";
import ClassicVariantFive from "./ClassicVariantFive";

const ClassicCustomizableResume = () => {
  const { toolbarProps } = useResumeBuilder();

  switch (toolbarProps.variant) {
    case "Classic Variant 1":
      return <ClassicVariantOne />;
    case "Classic Variant 2":
      return <ClassicVariantTwo />;
    case "Classic Variant 3":
      return <ClassicVariantThree />;
    case "Classic Variant 4":
      return <ClassicVariantFour />;
    case "Classic Variant 5":
      return <ClassicVariantFive />;
    default:
      return <div>No Variant Selected</div>;
  }
};

export default ClassicCustomizableResume;
