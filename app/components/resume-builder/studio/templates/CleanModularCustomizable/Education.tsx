import SectionHeader from "./SectionHeader";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const Education = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");
  return renderHeading(
    educationData[0],
    <div className={`section ${config.background} mt-8 relative`}>
      <SectionHeader title="EDUCATION" config={config} />
      <div className="space-y-4">
        {educationData.map((edu, index) => {
          const combined = combineAchievements(edu?.achievements);
          return (
            <div
              className="space-y-1"
              key={`edu-${index}`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <div className="flex justify-between">
                {renderIfNotEmpty(
                  edu.fieldOfStudy || edu.institutionName,
                  <h3
                    className={`${config.textColor} font-semibold`}
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "bodyText"
                      ),
                    }}
                  >
                    {edu.fieldOfStudy} | {edu.degree}
                  </h3>
                )}

                {renderIfNotEmpty(
                  edu.startDate || edu.graduationDate,
                  <span className={`${config.textColor}`}>
                    {edu.startDate} - {edu.graduationDate}
                  </span>
                )}
              </div>
              {renderIfNotEmpty(
                edu.institutionName,
                <p className={`${config.textColor} italic`}>
                  {edu.institutionName}
                </p>
              )}
              {renderIfNotEmpty(
                edu.grade,
                <p className={config.textColor}>
                  <span className="font-semibold">Grade: </span>
                  {edu.grade}
                </p>
              )}
              {renderIfNotEmpty(
                educationData[index]?.achievements?.[0]?.html ||
                  educationData[index]?.achievements?.[0]?.text,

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
