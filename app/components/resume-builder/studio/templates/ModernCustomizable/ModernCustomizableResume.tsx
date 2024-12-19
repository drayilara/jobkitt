import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import ModernDefault from "./ModernDefault";
import ModernBlack from "./ModernBlack";
import ModernNeutral from "./ModernNeutral";
import ModernPurple from "./ModernPurple";
import ModernPrimary from "./ModernPrimary";

const ModernCustomizableResume = () => {
  const { toolbarProps } = useResumeBuilder();

  switch (toolbarProps.variant) {
    case "Modern Default":
      return <ModernDefault />;
    case "Modern Black":
      return <ModernBlack />;
    case "Modern Neutral":
      return <ModernNeutral />;
    case "Modern Purple":
      return <ModernPurple />;
    case "Modern Primary":
      return <ModernPrimary />;
    default:
      return <div>No Variant Selected</div>;
  }
};

export default ModernCustomizableResume;
