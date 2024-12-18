import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Education = ({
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
  const educationData = getValues("education");

  return (
    <div className="section  ">
      {renderIfNotEmpty(
        educationData[0]?.institution,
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
          EDUCATIONAL SUMMARY
        </h2>
      )}

      <div className="grid grid-cols-2 justify-between gap-y-4">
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
                educationData[index]?.startDate,
                <p>
                  {edu.startDate} - {edu.graduationDate}
                </p>
              )}

              <p>
                {edu.degree} {edu.fieldOfStudy}
              </p>
              <p>{edu.institution}</p>
              <p>{edu.grade}</p>
            </div>
            {renderIfNotEmpty(
              educationData[index]?.achievements?.[0]?.html,
              <p
                className=" font-[500] mt-[12px] text-jkitt-dark-300"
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
              educationData[index]?.achievements?.[0]?.html,
              <ul className="pl-2">
                {edu?.achievements?.map((ach, idx) => (
                  <li
                    key={idx}
                    className={`list-disc list-inside ${config.paragraphText} font-[400] mt-[12px]`}
                    style={{
                      padding: "0px",
                      fontSize: calculateFontSize(
                        toolbarProps.fontSize,
                        "bulletPoints"
                      ),
                    }}
                    dangerouslySetInnerHTML={{ __html: ach.html }}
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

export default Education;
