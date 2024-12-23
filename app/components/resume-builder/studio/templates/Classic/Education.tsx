import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const EducationalSummary = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();
  const educationData = getValues("education");

  return (
    <div className="border-r border-jkitt-dark-50 space-y-[12px]">
      {renderIfNotEmpty(
        educationData[0]?.institutionName,
        <h2
          className=" font-[600] text-jkitt-dark-500"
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
            <p>
              {edu.degree} | {edu.fieldOfStudy}
            </p>
            <p>{edu.institutionName}</p>
            <p>{edu.grade}</p>
          </div>
          {renderIfNotEmpty(
            educationData[index]?.achievements?.[0]?.html,
            <p className=" font-[500] mt-[16px]">Achievements</p>
          )}
          {renderIfNotEmpty(
            educationData[index]?.achievements?.[0]?.html,
            <ul className="pl-2">
              {edu?.achievements?.map((ach, idx) => (
                <li
                  key={idx}
                  className="list-disc list-inside text-[#8A8A8A]  font-[400] mt-[12px] ql-editor"
                  dangerouslySetInnerHTML={{ __html: ach.html }}
                  style={{ padding: "0px" }}
                />
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
};

export default EducationalSummary;
