import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({
  paragraphText = "text-[#8a8a8a]",
  headlineBorderBottom = "border-jkitt-dark-500",
  wavy = false,
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html,
    <div className="section  ">
      <h2
        className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
          wavy
            ? "relative border-wavy"
            : `leading-[1.4] border-b-2 ${headlineBorderBottom}`
        }`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className={`${paragraphText} font-normal  ql-editor `}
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
