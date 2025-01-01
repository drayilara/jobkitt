import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { addAttributeToSummary, calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = () => {
  
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html || professional.text,
    <div className="section  border-[#e7e6ea] border-b mb-[16px]">
      <h2
        className=" font-[600] text-[#11092d] mb-[16px]"
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        PROFESSIONAL SUMMARY
      </h2>
      <div
        className="text-[#8A8A8A] font-[400]  ql-editor template-quill "
        dangerouslySetInnerHTML={{
          __html: addAttributeToSummary(professional.html, `style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            color: "#8A8A8A",
        }}  `) || professional.text,
        }}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
        
        }}
      />
    </div>
  );
};

export default ProfessionalSummary;
