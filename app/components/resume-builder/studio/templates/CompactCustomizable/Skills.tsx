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
        className={`flex gap-2  flex-wrap  ${config.textColor}`}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "bulletPoints"),
        }}
      >
        {skills.map((skill, index) => (
          <li
            key={`${skill}-${index}`}
            className={`p-1 ${config.boxBg} ${config.headlineText}`}
          >
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
export default Skills;
