import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const ProfessionalSummary = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const professional = getValues("professional");
  return renderIfNotEmpty(
    professional?.html,
    <div className="section  font-['Palatino']">
      <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[229px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
        PROFESSIONAL SUMMARY
      </h2>
      <p
        className="text-[#8a8a8a] font-normal text-xs  ql-editor leading-[18px]"
        dangerouslySetInnerHTML={{ __html: professional.html }}
        style={{ padding: "0px" }}
      />
    </div>
  );
};

export default ProfessionalSummary;
