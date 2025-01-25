import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import CompactDefault from "./CompactDefault";
import CompactBlue from "./CompactBlue";
import CompactOrange from "./CompactOrange";
import CompactGreen from "./CompactGreen";
import CompactBlack from "./CompactBlack";

const CompactCustomizableResume = () => {
  const { toolbarProps } = useResumeBuilder();
  switch (toolbarProps.variant) {
    case "Compact Default":
      return <CompactDefault />;
    case "Compact Blue":
      return <CompactBlue />;
    case "Compact Orange":
      return <CompactOrange />;
    case "Compact Green":
      return <CompactGreen />;
    case "Compact Black":
      return <CompactBlack />;
    default:
      return <CompactDefault />;
  }
};

export default CompactCustomizableResume;
