import { useState, useEffect } from "react";
import TipsAndGenerate from "./Tips";
import dynamic from "next/dynamic";
import useIsMobile from "@/app/hooks/useIsMobile";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import debounce from "lodash/debounce";
import toast from 'react-hot-toast';
import professionalSummarySuggestionRequest from "@/app/lib/professionalSummarySuggestionRequest";
import useAI from "@/app/hooks/useAI"
import { useGlobalContext } from "@/app/context/GlobalContext";
import {updateUser} from "@/app/lib/db";
import useUser from "@/app/hooks/useUser"


const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);

const ProfessionalSummary = () => {
  const {
    form: {
      formState: { errors },
      setValue,
      getValues,
    },
    jobDescription,
    inTailorMode,
    resumePageId,
    generatedResearch,
    storedResearch,
  } = useResumeBuilder();
  const experienceArr = getValues("experience");
  const skills = getValues("skills")
  const professionalSummary = getValues("professional");
  const [generating, setGenerating] = useState(false);
  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const isMobile = useIsMobile();
  const [AiSuggestions, setAiSuggestions] = useState([]);
  const {canUseAI, remainingCredits} = useAI();
  const { setOpenPricingModal } = useGlobalContext();
  const {user} = useUser()

  function hasValidAchievements(jobs) {
  // We return true as soon as we find one achievement with non-empty text or html
  return jobs.some((job) =>
    job.achievements.some(
      (achievement) =>
        (achievement.text && achievement.text.trim().length > 0) ||
        (achievement.html && achievement.html.trim().length > 0)
    )
  );
}


  const handleContentChange = (newContent) => {
    console.log("newContent: ", newContent)
    setContent(newContent);
    setValue(`professional.text`, newContent.replace(/<\/?[^>]+(>|$)/g, ""));
    setValue(`professional.html`, newContent);
  };
  const debouncedHandleContentChange = debounce(handleContentChange, 300);

    useEffect(() => {
      const timeOut = setTimeout(() => {
        const defaultProfessionalSummary = getValues("professional");
        console.log({defaultProfessionalSummary},'from default')
        const hasSomeSummary = defaultProfessionalSummary.text.length > 0
  
        if (hasSomeSummary) {
              setContent([{text:defaultProfessionalSummary.text, html: defaultProfessionalSummary.text}])
        }
      }, 1000);
      return () => clearTimeout(timeOut);

    }, [resumePageId, getValues,professionalSummary]);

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
          "You need to complete at least one experience to generate a professional summary"
        );
        return;
      }

      if (!professionalSummary.text || !professionalSummary.html) {
        toast("Please enter a little more info about yourself");
        return;
      }

      const research = generatedResearch || storedResearch;
      const payload = {
        userText: professionalSummary,
        description: inTailorMode ? jobDescription : "",
        experience: experienceArr,
        skills: skills,
        research: inTailorMode ? research : "",
      };

      const summary = await professionalSummarySuggestionRequest(payload);
      console.log({ summary })
      if(!summary.data) {
          toast("Please input sufficient information, or consider adding adding more experience and a professional summary");
          return;
      }
      if(remainingCredits !== Infinity) {
        const remaining = remainingCredits - 1
        toast(`You have free ${remaining} AI  credits remaining`);
        await updateUser(user?.uid, "aiCredits", remaining)
      }
      setOpenModal(true);
      setAiSuggestions(summary.data);
    } catch (error) {
      // Optional: log the error or display a toast
      console.error(error);
      toast("An error occurred while generating the summary");
    } finally {
      setGenerating(false);
    }
  };


  return (
    <section className="flex flex-col gap-3" key={`professional-summary-${resumePageId}`}>
      <div className="relative ">
        <DynamicQuillTextArea
          onContentChange={debouncedHandleContentChange}
          editContent={content}
          name={"professionalSummary"}
          label={"About yourself"}
          setOpenModal={setOpenModal}
          openModal={openModal}
          description={
            "Write 2-6 short sentences about yourself. Talk about your role, what you did, and any big achievements. Share what inspires you and the skills you’re good at."
          }
          AiSuggestions={AiSuggestions}
          userText={userText}
          selectableSuggestions = "single"
          section="professionalSummary"
        />
      </div>
      {(isMobile || openModal) && (
        <TipsAndGenerate
          action={handleGenerate}
          loading={generating}
          setOpenModal={setOpenModal}
        />
      )}
    </section>
  );
};

export default ProfessionalSummary;
