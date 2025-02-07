import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Experience = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return renderHeading(
    experiences[0],
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="WORK EXPERIENCE" config={config} />
      <div className="mt-4 flex flex-col gap-6">
        {experiences.map((exp, index) => {
          const combined = combineAchievements(exp?.achievements);
          return (
            <div
              key={`${exp.companyName}-${index}`}
              className="flex flex-col gap-3 relative"
            >
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experiences}
                direction="up"
              />
              <MoveButton
                index={index}
                config={config.paragraphText}
                setValue={setValue}
                fieldArrayName="experience"
                fieldArray={experiences}
                direction="down"
              />
              <div
                className={`flex justify-between items-start  ${config.paragraphText}`}
              >
                <div
                  className="flex gap-2 mr-4"
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {renderIfNotEmpty(
                    experiences[index]?.jobTitle,
                    <span className=" border-r border-[#928e9e] pr-[7px]">
                      {exp.jobTitle}
                    </span>
                  )}
                  {renderIfNotEmpty(
                    experiences[index]?.companyName ||
                      experiences[index]?.location,
                    <span className="">
                      {exp.companyName}{exp.company && exp.location ? ",":""} {exp.location}
                    </span>
                  )}
                </div>
                {renderIfNotEmpty(
                  experiences[index]?.startDate || experiences[index]?.endDate,
                  <p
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
                  className={`${config.paragraphText}  font-[400] text-wrap ql-editor template-quill`}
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
