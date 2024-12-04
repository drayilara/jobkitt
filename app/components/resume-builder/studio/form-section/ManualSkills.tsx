/* import { useState } from "react";

const ManualSkills = ({ skills, setSkills, selectedTags, setSelectedTags }) => {
  const [inputValue, setInputValue] = useState(""); // Store the current input

  // Handle adding a tag when pressing Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      e.preventDefault();
      setSkills([...skills, inputValue.trim()]);
      setInputValue(""); // Clear the input
    }
  };

  // Handle removing a tag
  const removeTag = (tag, indexToRemove) => {
    setSelectedTags(selectedTags.filter((t) => t !== tag));
    setSkills(skills.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="flex flex-wrap items-center gap-1 bg-jkitt-neutral-200 rounded-xl px-3 py-2 text-jkitt-dark-500 text-xs font-medium ">

      {skills.map((tag, index) => (
        <div
          key={index}
          className="flex items-center bg-jkitt-neutral-50  px-2 py-1 rounded-[6px]"
        >
          {tag}
          <button
            onClick={() => removeTag(tag, index)}
            className="ml-2 text-jkitt-dark-300 text-[8px] focus:outline-none"
          >
            ✕
          </button>
        </div>
      ))}

      <input
        type="text"
        placeholder="Skill"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-grow focus:outline-none focus:ring-0 bg-jkitt-neutral-200  border-none text-xs p-0 placeholder:italic placeholder:text-xs"
      />
    </div>
  );
};

export default ManualSkills;
 */

import { useState } from "react";

const ManualSkills = ({ manualSkills, setManualSkills }) => {
  const [inputValue, setInputValue] = useState(""); // Store the current input

  // Handle adding a manual skill
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      e.preventDefault();
      setManualSkills([...manualSkills, inputValue.trim()]); // Add new skill to manual skills
      setInputValue(""); // Clear the input
    }
  };

  // Handle removing a manual skill
  const removeSkill = (indexToRemove) => {
    setManualSkills(manualSkills.filter((_, index) => index !== indexToRemove)); // Remove skill by index
  };

  return (
    <div className="flex flex-wrap items-center gap-1 bg-jkitt-neutral-200 rounded-xl px-3 py-2 text-jkitt-dark-500 text-xs font-medium ">
      {/* Render manual skills */}
      {manualSkills.map((skill, index) => (
        <div
          key={index}
          className="flex items-center bg-jkitt-neutral-50  px-2 py-1 rounded-[6px]"
        >
          {skill}
          <button
            onClick={() => removeSkill(index)}
            className="ml-2 text-jkitt-dark-300 text-[8px] focus:outline-none"
          >
            ✕
          </button>
        </div>
      ))}
      {/* Input Field */}
      <input
        type="text"
        placeholder="Skill"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        className="flex-grow focus:outline-none focus:ring-0 bg-jkitt-neutral-200  border-none text-xs p-0 placeholder:italic placeholder:text-xs"
      />
    </div>
  );
};

export default ManualSkills;
