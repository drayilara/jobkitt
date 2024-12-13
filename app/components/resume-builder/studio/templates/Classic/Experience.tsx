import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const WorkExperience = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();

  const experiences = getValues("experience");
  return (
    <div className="">
      {renderIfNotEmpty(
        experiences[0]?.jobTitle,
        <h2 className="text-[16px] font-[600] text-jkitt-dark-500 mb-[16px]">
          WORK EXPERIENCE
        </h2>
      )}
      {experiences.map((exp, index) => (
        <div key={index} className="mb-[24px] last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <div>
              <p className="text-jkitt-dark-500 text-[14px] font-[600]">
                {exp.company}
              </p>
              <p className="text-jkitt-dark-300 text-[12px] font-[500]">
                {exp.jobTitle}
              </p>
              <p className="text-[#8A8A8A] text-[12px] font-[500]">
                {exp.location}
              </p>
            </div>
            {renderIfNotEmpty(
              experiences[index]?.startDate,
              <p className="text-[#8A8A8A] text-[12px] font-[500]">
                {exp.startDate} — {exp.endDate}
              </p>
            )}
          </div>
          {renderIfNotEmpty(
            experiences[index]?.achievements?.[0]?.html,
            <ul>
              {exp?.achievements?.map((ach, idx) => (
                <li
                  key={idx}
                  className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px]"
                  dangerouslySetInnerHTML={{ __html: ach.html }}
                />
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default WorkExperience;
