import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize } from "../ModularFunc";

const SectionHeader = ({ title, config }) => {
  const { toolbarProps } = useResumeBuilder();
  return (
    <div className={`w-full  mb-3 ${config.headerText}`}>
      <h2
        className={`uppercase tracking-widest font-bold`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
