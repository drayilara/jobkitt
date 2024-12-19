import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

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
    <div className="section  ">
      <h2
        className={` font-bold  ${config.heading} mb-2 tracking-wider `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        SKILLS
      </h2>
      <ul className="flex gap-2  flex-wrap ">
        {skills.map((skill, index) => (
          <li
            key={`${skill} - ${index}`}
            className={`flex gap-x-1.5  items-center h-[18px] ${config.paragraphText} leading-[18px]`}
            style={{
              fontSize: calculateFontSize(
                toolbarProps.fontSize,
                "bulletPoints"
              ),
            }}
          >
            <div className={`w-1.5 h-1.5 rounded-full ${config.circleBg}`} />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
