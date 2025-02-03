import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";
import SectionHeader from "./SectionHeader";

const Skills = ({ config }) => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();

  const manualSkills = getValues("skills.manual");
  const aiSkills = getValues("skills.ai");
  const skills = [...aiSkills, ...manualSkills];
  return renderIfNotEmpty(
    skills,
    <div className={`section ${config.background} mt-8 relative`}>
      <SectionHeader title="SKILLS" config={config} />
      <ul
        className={`grid grid-cols-2 justify-between gap-3  flex-wrap ${config.textColor}`}
      >
        {skills.map((skill, index) => (
          <li
            key={`${skill} - ${index}`}
            className="flex gap-x-1.5  items-center   leading-[18px] col-span-1"
            style={{
              fontSize: calculateFontSize(
                toolbarProps.fontSize,
                "bulletPoints"
              ),
            }}
          >
            <div
              className={`w-1 h-1 ${config.circleBg} rounded-full flex-shrink-0`}
            />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
