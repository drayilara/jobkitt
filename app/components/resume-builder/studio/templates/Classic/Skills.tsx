const SkillsSection = () => {
  const skills = [
    "Graphics Design",
    "Logo Design",
    "Frontend Development",
    "Design Thinking",
    "Visual Design",
    "Wireframing",
  ];

  return (
    <div className="border-r border-jkitt-dark-50">
      <h2 className="text-[16px] font-[500] text-jkitt-dark-500 mb-[16px]">
        SKILLS
      </h2>
      <ul className="list-disc list-inside text-[#8A8A8A] text-[12px] font-[400] space-y-[12px]">
        {skills.map((skill, index) => (
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  );
};

export default SkillsSection;
