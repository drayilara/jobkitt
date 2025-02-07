import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Experience = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();

  const experience = getValues("experience");
  return renderHeading(
    experience[0],
    <div
      className={`section border-b ${config.dividerColor} ${config.background} mt-8 pb-4 relative`}
    >
      <SectionHeader title="EXPERIENCE" config={config} />
      <div className="flex flex-col gap-y-4">
        {experience.map((exp, index) => {
          const combined = combineAchievements(exp?.achievements);
          return (
            <div
              key={index}
              className={`${config.textColor} flex flex-col gap-4 relative`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experience}
                direction="up"
              />
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experience}
                direction="down"
              />
              <div className={`flex justify-between gap-6 font-semibold`}>
                <h3
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {renderIfNotEmpty(
                    experience[index]?.jobTitle,
                    <span>{exp.jobTitle}</span>
                  )}
                  {renderIfNotEmpty(
                    experience[index]?.companyName,
                    <span>, {exp.companyName}</span>
                  )}
                  {renderIfNotEmpty(
                    experience[index]?.location,
                    <span>, {exp.location}</span>
                  )}
                </h3>
                {renderIfNotEmpty(
                  experience[index]?.startDate || experience[index]?.endDate,
                  <p
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "smallText"
                      ),
                    }}
                  >
                    {exp.startDate} {exp.startDate && exp.endDate ? "-" : ""} {exp.endDate}
                  </p>
                )}
              </div>
              {renderIfNotEmpty(
                experience[index]?.achievements?.[0]?.html ||
                  experience[index]?.achievements?.[0]?.text,

                <div
                  className={`${config.textColor} list-disc list-inside text-wrap  ql-editor template-quill`}
                  dangerouslySetInnerHTML={{
                    __html: combined.html || combined.text || "",
                  }}
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bulletPoints"
                    ),
                  }}
                />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Experience;
