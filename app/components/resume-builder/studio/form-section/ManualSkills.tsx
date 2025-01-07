import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { useState, useEffect } from "react";

const ManualSkills = () => {
  const [inputValue, setInputValue] = useState(""); // Store the current input
  const [manualSkills, setManualSkills] = useState([]);
  const {
    form: { setValue, getValues },
    selectedTags,
    setSelectedTags,
    resumePageId
  } = useResumeBuilder();
  const skillsArr = getValues("skills");
   useEffect(() => {
  const defaultSkills = getValues("skills");

  const hasAtleastOneUploadedSkill = defaultSkills.manual.length > 0

  if (hasAtleastOneUploadedSkill) {
        setManualSkills(defaultSkills.manual)
  }
}, [skillsArr , resumePageId,getValues]);

  // Handle adding a tag when pressing Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && inputValue.trim() !== "") {
      e.preventDefault();
      setManualSkills([...manualSkills, inputValue.trim()]);
      setValue("skills.manual", [...manualSkills, inputValue.trim()]);
      setInputValue(""); // Clear the input
    }
  };

  // Handle removing a tag
  const removeTag = (tag) => {
    // Filter out the manual skill to remove
    const updatedManualSkills = manualSkills.filter((t) => t !== tag);
    setManualSkills(updatedManualSkills); // Update manualSkills state

    // Update form state for manual skills
    setValue("skills.manual", updatedManualSkills);

    // Update AI-selected tags (optional, if AI tags and manual overlap)
    const updatedSelectedTags = selectedTags.filter((t) => t !== tag);
    setSelectedTags(updatedSelectedTags);
    setValue("skills.ai", updatedSelectedTags);
  };

  const skills = [...manualSkills, ...selectedTags];

  return (
    <div className="flex flex-wrap items-center gap-1 bg-jkitt-neutral-200 rounded-xl px-3 py-2 text-jkitt-dark-500 text-xs font-medium ">
      {skills.map((tag, index) => (
        <div
          key={`${tag}-${index}`}
          className="flex items-center bg-jkitt-neutral-50  px-2 py-1 rounded-[6px]"
        >
          {tag}
          <button
            onClick={() => removeTag(tag)}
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
