import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {  calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");

  return renderIfNotEmpty(
    professional.text,
    <div className="section">
      <h2
        className={` font-bold  ${config.heading} mb-2 tracking-wider `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <div
        className={`${config.paragraphText}   ql-editor template-quill `}
        dangerouslySetInnerHTML={{
         __html: professional?.html || professional?.text||'',
              
        }}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
        }}
      />
    </div>
  );
};

export default ProfessionalSummary;
