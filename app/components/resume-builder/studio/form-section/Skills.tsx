import { useState } from "react";
import AiGeneratedSkills from "./AiGeneratedSkills";
import ManualSkills from "./ManualSkills";

const Skills = ({ experienceArr }) => {
  const [skills, setSkills] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);
  return (
    <div className="flex flex-col gap-3">
      <ManualSkills
        skills={skills}
        setSkills={setSkills}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
      />
      <AiGeneratedSkills
        skills={skills}
        setSkills={setSkills}
        experienceArr={experienceArr}
        selectedTags={selectedTags}
        setSelectedTags={setSelectedTags}
      />
    </div>
  );
};

export default Skills;



