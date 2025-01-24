import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import CleanOceanBlue from "./CleanOceanBlue";
import CleanLavender from "./CleanLavender";
import CleanWarmSage from "./CleanWarmSage";
import CleanDustyRose from "./CleanDustyRose";
import CleanModern from "./CleanModern";

const CleanModularCustomizableResume = () => {
  const { toolbarProps } = useResumeBuilder();
  switch (toolbarProps.variant) {
    case "Clean Ocean Blue":
      return <CleanOceanBlue />;
    case "Clean Lavender":
      return <CleanLavender />;
    case "Clean Warm Sage":
      return <CleanWarmSage />;
    case "Clean Dusty Rose":
      return <CleanDustyRose />;
    case "Clean Modern":
      return <CleanModern />;
    default:
      return <CleanOceanBlue />;
  }
};

export default CleanModularCustomizableResume;
