import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const EducationalSummary = () => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");

  return (
    <div className=" space-y-[12px]">
      {renderHeading(
        educationData[0],
        <h2
          className=" font-[600] text-[#11092d] mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          EDUCATIONAL SUMMARY
        </h2>
      )}

      {educationData.map((edu, index) => {
        const combined = combineAchievements(edu?.achievements);
        return (
          <div
            key={index}
            className="text-[#8A8A8A]  font-[400] relative"
            style={{
              fontSize: calculateFontSize(toolbarProps.fontSize, "smallText"),
            }}
          >
            {index === 0 && (
              <MoveButton
                index={index}
                config={"text-[#8A8A8A]"}
                setValue={setValue}
                fieldArrayName="education"
                fieldArray={educationData}
                direction="down"
                additionalStyles="left-[-40px] right-[100%]"
              />
            )}
            {index > 0 && (
              <MoveButton
                index={index}
                config={"text-[#8A8A8A]"}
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
              {renderIfNotEmpty(
                edu.degree || edu.fieldOfStudy,
                <p>
                  {edu.fieldOfStudy} {edu.fieldOfStudy && edu.degree? "|":""} {edu.degree}
                </p>
              )}

              <p>{edu.institutionName}</p>
              <p>{edu.grade}</p>
            </div>

            {renderIfNotEmpty(
              educationData[index]?.achievements?.[0]?.html ||
                educationData[index]?.achievements?.[0]?.text,
              <p className=" font-[600] mt-[12px]">Achievements:</p>
            )}
            {renderIfNotEmpty(
              educationData[index]?.achievements?.[0]?.html ||
                educationData[index]?.achievements?.[0]?.text,

              <div
                className=" text-[#8A8A8A]  font-[400] mt-[4px] ql-editor template-quill"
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
  );
};

export default EducationalSummary;
