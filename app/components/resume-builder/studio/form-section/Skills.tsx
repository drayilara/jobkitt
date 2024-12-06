import { useState } from "react";
import AiGeneratedSkills from "./AiGeneratedSkills";
import ManualSkills from "./ManualSkills";

const Skills = () => {
  return (
    <div className="flex flex-col gap-3">
      <ManualSkills />
      <AiGeneratedSkills />
    </div>
  );
};

export default Skills;
