import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { addAttributeToSummary, calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    textHex: "#928e9e",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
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
     professional.text,
    <div className="section  ">
      <h2
        className={` font-bold  text-[#11092d] mb-2 tracking-wider inline-block ${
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
      <div
        className={`${config.paragraphText} font-normal  ql-editor template-quill `}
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

