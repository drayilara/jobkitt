import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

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
      {renderIfNotEmpty(
        experiences[0]?.jobTitle,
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
        {experiences.map((exp, index) => (
          <div key={`${exp.company}-${index}`} className="flex flex-col gap-3">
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
                  experiences[index]?.company,
                  <span className="h-[18px]">
                    {exp.company}, {exp.location}
                  </span>
                )}
              </div>
              {renderIfNotEmpty(
                experiences[index]?.startDate,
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
              experiences[index]?.achievements?.[0]?.html,
              <ul className="pl-2">
                {exp.achievements?.map((ach, idx) => (
                  <li
                    key={idx}
                    className={`list-disc list-inside ${config.paragraphText}  font-[400] mt-[12px] text-wrap`}
                    dangerouslySetInnerHTML={{ __html: ach.html }}
                    style={{
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "bulletPoints"
                      ),
                    }}
                  />
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Experience;
