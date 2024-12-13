import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderIfNotEmpty } from "../ModularFunc";

const Skills = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();

  const manualSkills = getValues("skills.manual");
  const aiSkills = getValues("skills.ai");
  const skills = [...aiSkills, ...manualSkills];
  return renderIfNotEmpty(
    skills,
    <div className="section  font-['Palatino']">
      <h2 className="text-base font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider w-[64px] h-6 border-b-2 border-jkitt-dark-500 fex items-start">
        SKILLS
      </h2>
      <ul className="flex gap-2  flex-wrap ">
        {skills.map((skill, index) => (
          <li
            key={skill - index}
            className="flex gap-x-1.5  items-center h-[18px] text-[#605a72] text-xs leading-[18px]"
          >
            <div className="w-1.5 h-1.5 bg-[#ebeef2]" />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
