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
    <div
      className={`section border-b ${config.dividerColor} ${config.background} pb-4 mt-8 relative`}
    >
      <SectionHeader title="SKILLS" config={config} />
      <ul
        className={`grid grid-cols-2 gap-3 ${config.textColor}`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "bulletPoints"),
        }}
      >
        {skills.map((skill, index) => (
          <li
            key={`${skill}-${index}`}
            className="flex gap-x-2 items-center col-span-1"
          >
            <div className={`w-1 h-1 ${config.circleBg} flex-shrink-0`}></div>
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Skills;
