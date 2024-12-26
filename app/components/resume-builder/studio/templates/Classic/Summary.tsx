import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html || professional.text,
    <div className="section  border-jkitt-dark-50 border-b mb-[16px]">
      <h2
        className=" font-[600] text-jkitt-dark-500 mb-[16px]"
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className="text-[#8A8A8A] text-[12px] font-[400] ql-editor"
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
