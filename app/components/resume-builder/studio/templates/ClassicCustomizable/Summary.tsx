import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-jkitt-dark-200",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-jkitt-dark-500",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();

  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html || professional.text,
    <div className="section  ">
      <h2
        className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
          config.wavy
            ? "relative border-wavy"
            : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
        }`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className={`${config.paragraphText} font-normal  ql-editor `}
        dangerouslySetInnerHTML={{
          __html: professional.html || professional.text,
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
