import { calculateFontSize } from "../ModularFunc";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const SectionHeader = ({ title, config }) => {
  const { toolbarProps } = useResumeBuilder();
  return (
    <div className={`${config.headerBg} p-2 mb-3`}>
      <h2
        className={`${config.textColor} font-semibold uppercase`}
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
