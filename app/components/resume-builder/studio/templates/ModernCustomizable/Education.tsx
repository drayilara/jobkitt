import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
  renderText,
} from "../ModularFunc";

const Education = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");
  console.log(educationData[0].achievements);

  return (
    <div className="section  ">
      {renderHeading(
        educationData[0],
        <h2
          className={` font-bold  ${config.heading} mb-2 tracking-wider  `}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          EDUCATIONAL SUMMARY
        </h2>
      )}

      <div className="flex flex-col gap-y-4">
        {educationData.map((edu, index) => (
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
                {renderText(edu.degree, "")} {renderText(edu.fieldOfStudy, "")}
              </p>
              <p>{renderText(edu.institutionName, "")}</p>
              <p>{renderText(edu.grade, "")}</p>
            </div>
            {renderIfNotEmpty(
              educationData[index]?.achievements?.[0]?.html,
              <p
                className={`font-[500] mt-[12px] ${config.boldText}`}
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
                className={`${config.paragraphText} font-[400] mt-[12px] ql-editor`}
                dangerouslySetInnerHTML={{
                  __html:
                    combineAchievements(edu?.achievements).html ||
                    combineAchievements(edu?.achievements).text,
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
        ))}
      </div>
    </div>
  );
};

export default Education;
