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
  const educationData = getValues("education");

  return renderHeading(
    educationData[0],
    <div className={`section  ${config.background} mt-6 relative`}>
      <SectionHeader title="EDUCATIONAL SUMMARY" config={config} />

      <div className="grid grid-cols-2 justify-between gap-4">
        {educationData.map((edu, index) => {
          const combined = combineAchievements(edu?.achievements);
          return (
            <div
              key={`edu-${index}`}
              className={` font-[400] col-span-1  relative ${config.paragraphText}`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              {index === 0 && (
                <MoveButton
                  index={index}
                  config={config.paragraphText}
                  setValue={setValue}
                  fieldArrayName="education"
                  fieldArray={educationData}
                  direction="down"
                  additionalStyles="right-[44px]"
                />
              )}
              {index > 0 && (
                <MoveButton
                  index={index}
                  config={config.paragraphText}
                  setValue={setValue}
                  fieldArrayName="education"
                  fieldArray={educationData}
                  direction="up"
                />
              )}

              <div className="space-y-[4px]">
                {renderIfNotEmpty(
                  edu.startDate || edu.graduationDate,
                  <p>
                    {edu.startDate} {edu.startDate && edu.graduationDate ? "-" : ""} {edu.graduationDate}
                  </p>
                )}

                <p>
                  {renderText(edu.degree, "")}{" "}
                  {renderText(edu.fieldOfStudy, "")}
                </p>
                <p>{renderText(edu.institutionName, "")}</p>
                <p>{renderText(edu.grade, "")}</p>
              </div>
              {renderIfNotEmpty(
                educationData[index]?.achievements?.[0]?.html,
                <p
                  className=" font-[500] mt-[12px] text-[#605a72]"
                  style={{
                    padding: "0px",
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "smallText"
                    ),
                  }}
                >
                  Achievements
                </p>
              )}
              {renderIfNotEmpty(
                educationData[index]?.achievements?.[0]?.html ||
                  educationData[index]?.achievements?.[0]?.text,

                <div
                  className={`${config.paragraphText} font-[400] mt-[12px] ql-editor template-quill`}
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
