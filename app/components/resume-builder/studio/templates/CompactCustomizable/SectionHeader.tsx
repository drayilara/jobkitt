import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize } from "../ModularFunc";

const SectionHeader = ({ title, config }) => {
  const { toolbarProps } = useResumeBuilder();
  return (
    <div
      className={`w-full  mb-3 ${config.headerText} flex items-center gap-5`}
    >
      <h2
        className={`uppercase tracking-widest font-bold `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </h2>
      <div className={`w-full h-[2px] ${config.dividerColor}`}></div>
    </div>
  );
};

export default SectionHeader;
