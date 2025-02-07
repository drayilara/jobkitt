import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  MoveButton,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const WorkExperience = () => {
  const {
    form: { getValues, setValue },
    toolbarProps,
  } = useResumeBuilder();

  const experiences = getValues("experience");
  return (
    <div className="">
      {renderHeading(
        experiences[0],
        <h2
          className=" font-[600] text-[#11092d] mb-[16px]"
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          WORK EXPERIENCE
        </h2>
      )}
      {experiences.map((exp, index) => {
        const combined = combineAchievements(exp?.achievements);
        return (
          <div key={index} className="mb-[24px] last:mb-0 relative">
            <MoveButton
              index={index}
              config={"text-[#11092d]"}
              setValue={setValue}
              fieldArrayName="experience"
              fieldArray={experiences}
              direction="up"
             additionalUpStyles="left-[-23px]"
            />
            <MoveButton
              index={index}
              config={"text-[#11092d]"}
              setValue={setValue}
              fieldArrayName="experience"
              fieldArray={experiences}
              direction="down"
            />
            <div className="flex justify-between items-start mb-[12px]">
              <div>
                <p
                  className="text-[#11092d] text-[14px] font-[600]"
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {exp.companyName}
                </p>
                <p
                  className="text-[#605a72]  font-[500]"
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "smallText"
                    ),
                  }}
                >
                  {exp.jobTitle}
                </p>
                <p
                  className="text-[#8A8A8A]  font-[500]"
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "smallText"
                    ),
                  }}
                >
                  {exp.location}
                </p>
              </div>
              {renderIfNotEmpty(
                experiences[index]?.startDate || experiences[index]?.endDate,
                <p
                  className="text-[#8A8A8A]  font-[500]"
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
              experiences[index]?.achievements?.[0]?.html ||
                experiences[index]?.achievements?.[0]?.text,

              <div
                className=" text-[#8A8A8A]  font-[400] mt-[12px] ql-editor template-quill"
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

export default WorkExperience;
