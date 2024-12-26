import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");

  return renderIfNotEmpty(
    professional?.html || professional.text,
    <div className="section">
      <h2
        className={` font-bold  ${config.heading} mb-2 tracking-wider `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className={`${config.paragraphText} font-normal  ql-editor `}
        dangerouslySetInnerHTML={{
          __html: professional?.html || professional?.text,
        }}
        style={{
          padding: "0px",
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
        }}
      />
    </div>
  );
};

export default ProfessionalSummary;
