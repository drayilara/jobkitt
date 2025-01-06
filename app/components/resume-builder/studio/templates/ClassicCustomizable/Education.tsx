import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";

const Education = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");

  return renderHeading(
    educationData[0],
    <div className="section  ">
      <h2
        className={` font-bold  text-[#11092d] mb-2 tracking-wider inline-block ${
          config.wavy
            ? "relative border-wavy"
            : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
        }`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        EDUCATIONAL SUMMARY
      </h2>

      <div className="grid grid-cols-2 justify-between gap-4">
        {educationData.map((edu, index) => {
          const combined = combineAchievements(edu?.achievements);
          return (
            <div
              key={`edu-${index}`}
              className={` font-[400] col-span-1 ] ${config.paragraphText}`}
              style={{
                fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
              }}
            >
              <div className="space-y-[4px]">
                {renderIfNotEmpty(
                  edu.startDate || edu.graduationDate,
                  <p>
                    {edu.startDate} - {edu.graduationDate}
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
