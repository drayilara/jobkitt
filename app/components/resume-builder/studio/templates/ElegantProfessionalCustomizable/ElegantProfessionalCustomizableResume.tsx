import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import ElegantClassic from "./ElegantClassic";
import ElegantModern from "./ElegantModern";
import ElegantMinimalist from "./ElegantMinimalist";
import ElegantBold from "./ElegantBold";
import ElegantPurple from "./ElegantPurple";

const ElegantProfessionalCustomizableResume = () => {
  const { toolbarProps } = useResumeBuilder();
  switch (toolbarProps.variant) {
    case "Elegant Classic":
      return <ElegantClassic />;
    case "Elegant Modern":
      return <ElegantModern />;
    case "Elegant Minimalist":
      return <ElegantMinimalist />;
    case "Elegant Bold":
      return <ElegantBold />;
    case "Elegant Purple":
      return <ElegantPurple />;
    default:
      return <ElegantClassic />;
  }
};

export default ElegantProfessionalCustomizableResume;
