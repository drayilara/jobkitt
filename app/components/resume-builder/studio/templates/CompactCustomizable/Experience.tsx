import SectionHeader from "./SectionHeader";
import {
  calculateFontSize,
  combineAchievements,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const Experience = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return renderHeading(
    experiences[0],
    <div className={`${config.background} mt-8 relative`}>
      <SectionHeader title="WORK EXPERIENCE" config={config} />
      <div className="flex flex-col gap-y-4">
        {experiences.map((exp, index) => {
          const combined = combineAchievements(exp?.achievements);
          return (
            <div
              key={`${exp.companyName}-${index}`}
              className="space-y-1 relative"
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experiences}
                direction="up"
              />
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experiences}
                direction="down"
              />
              <div className="flex justify-between">
                {renderIfNotEmpty(
                  exp.jobTitle || exp.companyName,
                  <h3
                    className={`${config.textColor} font-semibold`}
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "bodyText"
                      ),
                    }}
                  >
                    {exp.jobTitle} {exp.jobTitle && exp.companyName ? "|" : ""} {exp.companyName}
                  </h3>
                )}
                {renderIfNotEmpty(
                  experiences[index]?.startDate || experiences[index]?.endDate,
                  <p
                    className={`${config.textColor} italic`}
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
                exp.location,
                <p className={`${config.textColor} font-[500]`}>
                  {exp.location}
                </p>
              )}
              {renderIfNotEmpty(
                experiences[index]?.achievements?.[0]?.html ||
                  experiences[index]?.achievements?.[0]?.text,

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
