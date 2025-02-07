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

const Education = ({ config }) => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();

  const education = getValues("education");
  return renderHeading(
    education[0],
    <div className={`section border-b ${config.dividerColor} pb-4`}>
      <SectionHeader title="EDUCATION" config={config} />
      <div className="flex flex-col gap-y-4">
        {education.map((edu, index) => {
          const combined = combineAchievements(edu?.achievements);
          return (
            <div
              key={index}
              className={`${config.textColor} flex flex-col gap-1 relative`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="education"
                fieldArray={education}
                direction="up"
              />
              <MoveButton
                index={index}
                config={config.textColor}
                setValue={setValue}
                fieldArrayName="education"
                fieldArray={education}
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
                    education[index]?.degree,
                    <span>{edu.degree}</span>
                  )}
                  {edu.fieldOfStudy && edu.degree && <span>, </span>}
                  {renderIfNotEmpty(
                    edu?.fieldOfStudy,
                    <span>{edu.fieldOfStudy}</span>
                  )}
                </h3>
                {renderIfNotEmpty(
                  edu?.startDate || edu.graduationDate,
                  <p
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "smallText"
                      ),
                    }}
                  >
                    {edu.startDate} {edu.startDate && edu.graduationDate ? "-" : ""} {edu.graduationDate}
                  </p>
                )}
              </div>
              <p>{renderText(edu.institutionName, "")}</p>
              {renderIfNotEmpty(
                edu.grade,
                <p className={config.textColor}>
                  <span className="font-semibold">Grade: </span>
                  {edu.grade}
                </p>
              )}
              {renderIfNotEmpty(
                education[index]?.achievements?.[0]?.html ||
                  education[index]?.achievements?.[0]?.text,

                <div
                  className={`${config.textColor} font-[400] mt-[12px] ql-editor template-quill`}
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

export default Education;
