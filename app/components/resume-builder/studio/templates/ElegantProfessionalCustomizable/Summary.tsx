import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const ProfessionalSummary = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();

  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional.text,
    <div className={`section border-b ${config.dividerColor} pb-4`}>
      <SectionHeader
        title={"PROFESSIONAL SUMMARY"}
        config={config}
        draggable={false}
      />
      <div
        className={`${config.textColor} font-normal  ql-editor template-quill `}
        dangerouslySetInnerHTML={{
          __html: professional?.html || professional?.text || "",
        }}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
        }}
      />
    </div>
  );
};

export default ProfessionalSummary;
