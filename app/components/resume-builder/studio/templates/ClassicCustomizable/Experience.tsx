import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import {
  calculateFontSize,
  combineAchievements,
  renderHeading,
  renderIfNotEmpty,
} from "../ModularFunc";

const Experience = ({
  config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-jkitt-dark-200",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-jkitt-dark-500",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  },
}) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const experiences = getValues("experience");
  return (
    <div className="section  ">
      {renderHeading(
        experiences[0],
        <h2
          className={` font-bold  text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
            config.wavy
              ? "relative border-wavy"
              : `leading-[1.4] border-b-2 ${config.headlineBorderBottom}`
          }`}
          style={{
            fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          }}
        >
          WORK EXPERIENCE
        </h2>
      )}
      <div className="mt-4 flex flex-col gap-6">
        {experiences.map((exp, index) => {
          const combined = combineAchievements(exp?.achievements);
          return (
            <div key={`${exp.companyName}-${index}`} className="flex flex-col gap-3">
              <div
                className={`flex justify-between items-center h-[18px] ${config.paragraphText}`}
              >
                <div
                  className="flex gap-2 h-[18px]"
                  style={{
                    fontSize: calculateFontSize(
                      toolbarProps.fontSize,
                      "bodyText"
                    ),
                  }}
                >
                  {renderIfNotEmpty(
                    experiences[index]?.jobTitle,
                    <span className="h-[18px] border-r border-[#928e9e] pr-[7px]">
                      {exp.jobTitle}
                    </span>
                  )}
                  {renderIfNotEmpty(
                    experiences[index]?.companyName,
                    <span className="h-[18px]">
                      {exp.companyName}, {exp.location}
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
                  className={`${config.paragraphText}  font-[400] text-wrap mt-[12px] ql-editor`}
                  dangerouslySetInnerHTML={{
                    __html:
                      combined.html ||
                      combined.text,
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
          )
        })}
      </div>
    </div>
  );
};

export default Experience;
