import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const WorkExperience = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();

  const experiences = getValues("experience");
  return (
    <div className="">
      {renderIfNotEmpty(
        experiences[0]?.jobTitle,
        <h2
          className=" font-[600] text-jkitt-dark-500 mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          WORK EXPERIENCE
        </h2>
      )}
      {experiences.map((exp, index) => (
        <div key={index} className="mb-[24px] last:mb-0">
          <div className="flex justify-between items-start mb-[12px]">
            <div>
              <p
                className="text-jkitt-dark-500 text-[14px] font-[600]"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {exp.company}
              </p>
              <p
                className="text-jkitt-dark-300  font-[500]"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "smallText"
                  ),
                }}
              >
                {exp.jobTitle}
              </p>
              <p
                className="text-[#8A8A8A]  font-[500]"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "smallText"
                  ),
                }}
              >
                {exp.location}
              </p>
            </div>
            {renderIfNotEmpty(
              experiences[index]?.startDate,
              <p
                className="text-[#8A8A8A]  font-[500]"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "smallText"
                  ),
                }}
              >
                {exp.startDate} — {exp.endDate}
              </p>
            )}
          </div>
          {renderIfNotEmpty(
            experiences[index]?.achievements?.[0]?.html || experiences[index]?.achievements?.[0]?.text,
            <ul>
              {exp?.achievements?.map((ach, idx) => (
                <li
                  key={idx}
                  className="list-disc list-inside text-[#8A8A8A]  font-[400] mt-[12px]"
                  dangerouslySetInnerHTML={{ __html: ach.html || ach.text }}
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bulletPoints"
                    ),
                  }}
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
