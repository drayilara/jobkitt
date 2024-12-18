import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize, renderIfNotEmpty } from "../ModularFunc";

const Skills = ({
  headlineBorderBottom = "border-jkitt-dark-500",
  squareBg = "bg-[#ebeef2]",
  wavy = false,
}) => {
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
        className={` font-bold leading-normal text-jkitt-dark-500 mb-2 tracking-wider inline-block ${
          wavy
            ? "relative border-wavy"
            : `leading-[1.4] border-b-2 ${headlineBorderBottom}`
        }`}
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
            className="flex gap-x-1.5  items-center h-[18px] text-[#605a72] leading-[18px]"
            style={{
              fontSize: calculateFontSize(
                toolbarProps.fontSize,
                "bulletPoints"
              ),
            }}
          >
            <div className={`w-1.5 h-1.5 ${squareBg}`} />
            <span>{skill}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Skills;
