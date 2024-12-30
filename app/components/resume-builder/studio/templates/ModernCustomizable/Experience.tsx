import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const Experience = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return (
    <div className="section  ">
      {renderHeading(
        experiences[0],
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
        {experiences.map((exp, index) => {
          const combined = combineAchievements(exp?.achievements);
          return (
            <div key={`${exp.companyName}-${index}`} className="flex flex-col gap-3">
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
                    experiences[index]?.companyName,
                    <span
                      className={`${config.lightText} h-[18px]`}
                      style={{
                        fontSize: calculateFontSize(
                          toolbarProps.fontSize,
                          "smallText"
                        ),
                      }}
                    >
                      {exp.companyName}, {exp.location}
                    </span>
                  )}
                </div>
                {renderIfNotEmpty(
                  experiences[index]?.startDate || experiences[index]?.endDate,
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
                experiences[index]?.achievements?.[0]?.html ||
                  experiences[index]?.achievements?.[0]?.text,
  
                <div
                  className={`${config.paragraphText}  font-[400] text-wrap mt-[12px] ql-editor`}
                  dangerouslySetInnerHTML={{
                    __html:
                      combined.html ||
                      combined.text,
                  }}
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bulletPoints"
                    ),
                    padding: "0",
                  }}
                />
              )}
            </div>
          )
        })}
      </div>
    </div>
  );
};

export default Experience;
