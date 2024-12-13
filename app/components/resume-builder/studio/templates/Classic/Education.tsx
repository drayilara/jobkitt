import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const EducationalSummary = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const educationData = getValues("education");

  return (
    <div className="border-r border-jkitt-dark-50 space-y-[12px]">
      {renderIfNotEmpty(
        educationData[0]?.institution,
        <h2 className="text-[16px] font-[600] text-jkitt-dark-500">
          EDUCATIONAL SUMMARY
        </h2>
      )}

      {educationData.map((edu, index) => (
        <div key={index} className="text-[#8A8A8A] text-[12px] font-[400]">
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
            <p className="text-[12px] font-[500] mt-[16px]">Achievements</p>
          )}
          {renderIfNotEmpty(
            educationData[index]?.achievements?.[0]?.html,
            <ul className="pl-2">
              {edu?.achievements?.map((ach, idx) => (
                <li
                  key={idx}
                  className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px] ql-editor"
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
