import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const EducationalSummary = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");
 

  return (
    <div className="border-r border-jkitt-dark-50 space-y-[12px]">
      {renderHeading(
        educationData[0],
        <h2
          className=" font-[600] text-jkitt-dark-500 mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          EDUCATIONAL SUMMARY
        </h2>
      )}

      {educationData.map((edu, index) => (
        <div
          key={index}
          className="text-[#8A8A8A]  font-[400]"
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
            {renderIfNotEmpty(
              edu.degree || edu.fieldOfStudy,
              <p>
                {edu.degree} | {edu.fieldOfStudy}
              </p>
            )}

            <p>{edu.institutionName}</p>
            <p>{edu.grade}</p>
          </div>


          {renderIfNotEmpty(
            educationData[index]?.achievements?.[0]?.html || educationData[index]?.achievements?.[0]?.text,
            <p className=" font-[500] mt-[16px]">Achievements</p>
          )}
          {renderIfNotEmpty(
                         educationData[index]?.achievements?.[0]?.html ||
                         educationData[index]?.achievements?.[0]?.text,

            <div
              className=" text-[#8A8A8A]  font-[400] mt-[12px] ql-editor"
              dangerouslySetInnerHTML={{ __html: combineAchievements(edu?.achievements).html  || combineAchievements(edu?.achievements).text }}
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
  );
};

export default EducationalSummary;
