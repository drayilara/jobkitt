import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Education = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const educationData = getValues("education");

  return (
    <div className="section  font-['Palatino']">
      {renderIfNotEmpty(
        educationData[0]?.institution,
        <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[222px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
          EDUCATIONAL SUMMARY
        </h2>
      )}

      <div className="grid grid-cols-2 justify-between gap-y-4">
        {educationData.map((edu, index) => (
          <div
            key={`edu-${index}`}
            className="text-[#8A8A8A] text-[12px] font-[400] col-span-1 leading-[18px]"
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
              <p className="text-[12px] font-[500] mt-[12px] text-jkitt-dark-300">
                Achievements
              </p>
            )}
            {renderIfNotEmpty(
              educationData[index]?.achievements?.[0]?.html,
              <ul className="pl-2">
                {edu?.achievements?.map((ach, idx) => (
                  <li
                    key={idx}
                    className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] mt-[12px] "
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
