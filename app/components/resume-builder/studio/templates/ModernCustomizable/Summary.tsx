import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");
  console.log(config);
  return renderIfNotEmpty(
    professional?.html,
    <div className="section">
      <h2
        className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className={`${config.paragraphText} font-normal  ql-editor `}
        dangerouslySetInnerHTML={{ __html: professional.html }}
        style={{
          padding: "0px",
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
        }}
      />
    </div>
  );
};

export default ProfessionalSummary;
