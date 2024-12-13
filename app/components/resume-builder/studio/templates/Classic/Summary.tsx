import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html,
    <div className="section  border-jkitt-dark-50 border-b mb-[16px]">
      <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className="text-[#8A8A8A] text-[12px] font-[400] ql-editor"
        dangerouslySetInnerHTML={{ __html: professional.html }}
        style={{ padding: "0px" }}
      />
    </div>
  );
};

export default ProfessionalSummary;
