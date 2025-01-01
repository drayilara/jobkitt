import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const SkillsSection = () => {
  const {
    form: { getValues },
    toolbarProps,
  } = useResumeBuilder();

  const manualSkills = getValues("skills.manual");
  const aiSkills = getValues("skills.ai");
  const skills = [...aiSkills, ...manualSkills];
  return renderIfNotEmpty(
    skills,
    <div className="border-r border-[#e7e6ea]">
      <h2
        className="font-[600] text-[#11092d] mb-[16px]"
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        SKILLS
      </h2>
      <ul
        className="list-disc list-inside text-[#8A8A8A]  font-[400] space-y-[12px]"
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "bulletPoints"),
        }}
      >
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsSection;
