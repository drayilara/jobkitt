"use client"

import {useState} from "react";
import AIicon from "@/app/components/icons/AIicon";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import skillsSuggestionRequest from "@/app/lib/skillsSuggestionRequest";
import Icon from "@/app/components/icons/PurpleLoadingIcon";
import toast from "react-hot-toast";
import useAI from "@/app/hooks/useAI"
import { useGlobalContext } from "@/app/context/GlobalContext";
import {updateUser} from "@/app/lib/db";
import useUser from "@/app/hooks/useUser"


const AiGeneratedSkills = () => {
  const {
    form: { setValue, getValues },
    selectedTags,
    setSelectedTags,
    jobDescription,
    inTailorMode,
    storedResearch,
    generatedResearch
  } = useResumeBuilder();
  const {canUseAI, remainingCredits} = useAI();
  const { setOpenPricingModal } = useGlobalContext();
  const {user} = useUser()


  const experienceArr = getValues("experience");
  const professionalSummary = getValues("professional");
  const projects = getValues("projects");
  const [generating, setGenerating] = useState(false);
  const [AiSuggestions, setAiSuggestions] = useState([]);

  function hasValidAchievements(jobs) {
    return jobs.some((job) =>
      job.achievements.some(
        (achievement) =>
          (achievement.text && achievement.text.trim().length > 0) ||
          (achievement.html && achievement.html.trim().length > 0)
      )
    );
  }

  // Handle click for toggling the selection of a tag
  const handleClick = (tag) => {
    if (selectedTags.includes(tag)) {
      // If the tag is already selected, remove it from both selectedTags and skills
      setSelectedTags(selectedTags.filter((t) => t !== tag));
      setValue(
        "skills.ai",
        selectedTags.filter((t) => t !== tag)
      );
    } else {
      // Otherwise, add the tag to both selectedTags and skills
      setSelectedTags([...selectedTags, tag]);
      setValue("skills.ai", [...selectedTags, tag]);
    }
  };

  const handleGenerate = async () => {
    try {
      if(!canUseAI) {
        toast.error("You have used up your free AI credits, please upgrade.")
        setTimeout(() => {
            toast.dismiss();
            setOpenPricingModal(true)
        }, 3000)
        return;
      }
      setGenerating(true);

      const isValid = hasValidAchievements(experienceArr);
      if (!isValid) {
        toast(
          "You need to complete at least one experience to generate skills"
        );
        return;
      }


      const research = generatedResearch || storedResearch;

      const payload = {
        experience: experienceArr,
        projects,
        description: inTailorMode ? jobDescription : "",
        research: inTailorMode ? research : "",
      };

      const skills = await skillsSuggestionRequest(payload);
      if(!skills.data) {
          toast("Insufficient information, please consider adding more work experience");
          return;
      }
      if(remainingCredits !== Infinity) {
        const remaining = remainingCredits - 1
        toast(`You have free ${remaining} AI  credits remaining`);
        await updateUser(user?.uid, "aiCredits", remaining)
      }
      setAiSuggestions(skills.data)
      console.log({ skills });
    } catch (error) {
      // Optional: log the error or display a toast
      console.error(error);
      toast("An error occurred while generating the skills");
    } finally {
      setGenerating(false);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex gap-[6px]" onClick={handleGenerate}>
        <AIicon />
        <span className="text-xs font-medium  text-jkitt-purple-500 underline cursor-pointer">
          Generate skills with AI
        </span>
      </div>
      
      {generating ? (
        <div>
            <Icon />
        </div>
      ) : (
        <div className="flex flex-wrap gap-x-1 gap-y-4">
          {AiSuggestions?.map((tag, index) => (
            <div
              key={`${tag.skill}-${index}`}
              className={`flex items-center ${
                selectedTags.includes(tag.skill)
                  ? "text-white bg-gradient-to-b from-[#6b41f6] to-[#8967f8]"
                  : "bg-jkitt-neutral-300 text-jkitt-dark-300"
              } text-[10px] px-2 py-1 rounded-[6px] cursor-pointer`}
              onClick={() => handleClick(tag.skill)}
            >
              {tag.skill}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AiGeneratedSkills;

