import AIicon from "@/app/components/icons/AIicon";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const AiGeneratedSkills = () => {
  const {
    form: { setValue, getValues },
    skills,
    setSkills,
    selectedTags,
    setSelectedTags,
  } = useResumeBuilder();

  const experienceArr = getValues("experience");
  //from backend
  const AiSuggestions = [
    "Prototype",
    "Wireframes",
    "Logo",
    "Design System",
    "User Persona",
    "Logo design",
    "UX Research",
    "Prototyping",
  ];

  // Handle click for toggling the selection of a tag
  const handleClick = (tag) => {
    if (selectedTags.includes(tag)) {
      // If the tag is already selected, remove it from both selectedTags and skills
      setSelectedTags(selectedTags.filter((t) => t !== tag));
      setValue(
        "skills.ai",
        selectedTags.filter((t) => t !== tag)
      );
      setSkills(skills.filter((skill) => skill !== tag)); // Remove from skills
    } else {
      // Otherwise, add the tag to both selectedTags and skills
      setSelectedTags([...selectedTags, tag]);
      setValue("skills.ai", [...selectedTags, tag]);
      setSkills([...skills, tag]); // Add to skills
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-[6px]">
        <AIicon />
        <span className="text-xs font-medium text-jkitt-dark-200">
          AI Generated Skills
        </span>
      </div>
      {experienceArr.length === 0 || !experienceArr[0]?.jobTitle ? (
        <p className="text-[10px] text-jkitt-dark-200 font-medium leading-[150%]">
          Note that you need to add at least one work experience in order for AI
          to provide skill suggestions.
        </p>
      ) : (
        <div className="flex flex-wrap gap-x-1 gap-y-4">
          {AiSuggestions.map((tag, index) => (
            <div
              key={index}
              className={`flex items-center ${
                selectedTags.includes(tag)
                  ? "text-white bg-gradient-to-b from-[#6b41f6] to-[#8967f8]"
                  : "bg-jkitt-neutral-300 text-jkitt-dark-300"
              } text-[10px] px-2 py-1 rounded-[6px] cursor-pointer`}
              onClick={() => handleClick(tag)}
            >
              {tag}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiGeneratedSkills;
