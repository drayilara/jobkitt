import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Experience = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return (
    <div className="section  font-['Palatino']">
      {renderIfNotEmpty(
        experiences[0]?.jobTitle,
        <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[174px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
          WORK EXPERIENCE
        </h2>
      )}
      <div className="mt-4 flex flex-col gap-6">
        {experiences.map((exp, index) => (
          <div key={`${exp.company}-${index}`} className="flex flex-col gap-3">
            <div className="flex justify-between items-center h-[18px] text-[#8A8A8A]">
              <div className="flex gap-2 h-[18px] text-sm">
                {renderIfNotEmpty(
                  experiences[index]?.jobTitle,
                  <span className="h-[18px] border-r border-[#928e9e] pr-[7px]">
                    {exp.jobTitle}
                  </span>
                )}
                {renderIfNotEmpty(
                  experiences[index]?.company,
                  <span className="h-[18px]">
                    {exp.company}, {exp.location}
                  </span>
                )}
              </div>
              {renderIfNotEmpty(
                experiences[index]?.startDate,
                <p className="text-xs">
                  {exp.startDate} - {exp.endDate}
                </p>
              )}
            </div>
            {renderIfNotEmpty(
              experiences[index]?.achievements?.[0]?.html,
              <ul className="pl-2">
                {exp.achievements?.map((ach, idx) => (
                  <li
                    key={idx}
                    className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px] text-wrap"
                    dangerouslySetInnerHTML={{ __html: ach.html }}
                  />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
