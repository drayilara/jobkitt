import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Experience = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return (
    <div className="section  ">
      {renderIfNotEmpty(
        experiences[0]?.jobTitle,
        <h2
          className={` font-bold  ${config.heading} mb-2 tracking-wider `}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          WORK EXPERIENCE
        </h2>
      )}
      <div className="mt-4 flex flex-col gap-4">
        {experiences.map((exp, index) => (
          <div key={`${exp.company}-${index}`} className="flex flex-col gap-3">
            <div
              className={`flex justify-between items-center h-[18px] ${config.paragraphText}`}
            >
              <div
                className="flex flex-col gap-1"
                style={{
                  fontSize: calculateFontSize(
                    toolbarProps.fontSize,
                    "bodyText"
                  ),
                }}
              >
                {renderIfNotEmpty(
                  experiences[index]?.jobTitle,
                  <span className="font-bold h-[18px]">{exp.jobTitle}</span>
                )}
                {renderIfNotEmpty(
                  experiences[index]?.company,
                  <span
                    className={`${config.lightText} h-[18px]`}
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "smallText"
                      ),
                    }}
                  >
                    {exp.company}, {exp.location}
                  </span>
                )}
              </div>
              {renderIfNotEmpty(
                experiences[index]?.startDate,
                <p
                  className={config.lightText}
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "smallText"
                    ),
                  }}
                >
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
                    className={`list-disc list-inside ${config.paragraphText}  font-[400] mt-[12px] text-wrap`}
                    dangerouslySetInnerHTML={{ __html: ach.html }}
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
    </div>
  );
};

export default Experience;
