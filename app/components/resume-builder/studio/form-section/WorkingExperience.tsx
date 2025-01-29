import { useState, useEffect, useRef } from "react";
import AddSectionBtn from "./AddSectionBtn";
import FieldPreview from "./FieldPreview";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import InputField from "@/app/components/shared/InputField";
import dynamic from "next/dynamic";
import DateFieldWithToggle from "./DateFieldWithToggle";
import TipsAndGenerate from "./Tips";
import debounce from "lodash/debounce";
import { stripHTMLTags } from "./FormIcons";
import generateExperience from "@/app/lib/experienceSuggestionRequest";
import toast from 'react-hot-toast';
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

const WorkingExperience = () => {
  const {
    form: {
      register,
      formState: { errors },
      setValue,
      getValues,
      reset
    },
    experienceCards,
    resumePageId,
    setExperienceCards,
    debouncedHandleInputChange,
    jobDescription,
    template,
    inTailorMode,
    generatedResearch,
    storedResearch,
  } = useResumeBuilder();

  const experienceArr = getValues("experience");
   const {canUseAI, remainingCredits} = useAI();
  const { setOpenPricingModal } = useGlobalContext();
  const {user} = useUser()

  const [experienceDialog, setexperienceDialog] = useState(
    experienceCards.length === 0
  );
  const [submitBtn, setSubmitBtn] = useState(experienceCards.length === 0);
  const [editContent, setEditContent] = useState([]);
  const [content, setContent] = useState("");
  const [userText, setUserText] = useState(content);
  const [openModal, setOpenModal] = useState(false); /* this state actually represents the popover with the generated ai suggestions */
  const [currentIndex, setCurrentIndex] = useState(
    experienceArr.length != 0 ? experienceArr.length - 1 : experienceArr.length
  );
  const [error, setError] = useState(false);
  const isMobile = useIsMobile();
  const [generating, setGenerating] = useState(false);
  const [AiSuggestions, setAiSuggestions] = useState([]);



  const handleContentChange = (newContent) => {
    setError(false);
    setContent(newContent);
  
    const cleanedContent = newContent.replace(/<\/?ol[^>]*>/g, ""); // Remove <ol> and </ol> tags
  
    // Modify the splitting regex to split at "" before <li> or at <br> and <p> tags
    const segments = cleanedContent
      .split(/(?=<li[^>]*>)|<br\s*\/?>|<\/?p[^>]*>/i) // Retain <li> while splitting
      .map((segment) => segment.trim())
      .filter((segment) => segment !== "");
  
    const achievements = segments.map((segment) => ({
      // Map to achievements array
      text: stripHTMLTags(segment),
      html: segment, // Retain the HTML including <li> tags
    }));
  
    // Update the achievements array in the form
    setValue(`experience.${currentIndex}.achievements`, achievements);
  };
  

  const debouncedHandleContentChange = debounce(handleContentChange, 300);

  const handleAddExperience = () => {
    console.log("called add..")
    const newExperience = {
      jobTitle: "",
      location: "",
      startDate: "",
      endDate: "",
      achievements: [{ text: "", html: "" }],
    };

    const updatedExperience = [...experienceArr, newExperience];
    console.log("updatedExperience: ", updatedExperience);
    setValue("experience", updatedExperience);
    setCurrentIndex(updatedExperience.length - 1);
    setexperienceDialog(true);
    setEditContent([])
    setSubmitBtn(true);
    setUserText("");
    setOpenModal(false);
  };

  useEffect(() => { 

        const timeout = setTimeout(() => {
         const defaultExperience = getValues("experience");
       
         console.log("defaultExperience: ", defaultExperience)
       
         const hasTruthyField = defaultExperience.some((experience) =>
           Object.values(experience).some((value) => {
             if (Array.isArray(value)) {
               return value.some((achievement) =>
                 Object.values(achievement).some((achievementValue) => !!achievementValue)
               );
             }
             return !!value;
           })
         );
       
         if (hasTruthyField) {
           setExperienceCards(defaultExperience);
           setexperienceDialog(false);
           setSubmitBtn(false);
         } else if (defaultExperience.length > 0) {

          setExperienceCards([]);
          setexperienceDialog(true);
          setSubmitBtn(true);
        }
        }, 1000);
        return () => clearTimeout(timeout);
     }       , [experienceArr, resumePageId, getValues]);


  const handleEditExperience = (index) => {
    const selectedExperience = experienceCards[index];
    const editContent = selectedExperience.achievements|| [{text: "", html: ""}];
    setCurrentIndex(index);
    // Pre-fill form fields
    setValue(`experience.${index}.jobTitle`, selectedExperience.jobTitle);
    setValue(`experience.${index}.companyName`, selectedExperience.companyName);
    setValue(`experience.${index}.location`, selectedExperience.location);
    setValue(`experience.${index}.startDate`, selectedExperience.startDate);
    setValue(`experience.${index}.endDate`, selectedExperience.endDate);
    setEditContent(editContent);
    setExperienceCards([]); /* Let only the currently edited card show */
    setexperienceDialog(true);
    setSubmitBtn(true);
    setAiSuggestions([]);
    setOpenModal(false)
  };


  console.log("openModal: ", openModal)
  console.log("aiSuggestions: ", AiSuggestions)

  const handleRemoveCard = (indexToRemove) => {
  console.log("Remove called....");
  const updatedCards = experienceArr.filter((_, index) => index !== indexToRemove);
  setExperienceCards(updatedCards);
  const currentValues = getValues();
  const updatedValues = { ...currentValues, experience: updatedCards };
  reset(updatedValues);
};


   console.log("experienceArr: ", experienceArr);


  const onSubmit = () => {
    console.log("called submit")
    if (content.length === 0) {
      setError(true);
    } else {
      const updatedExperience = getValues("experience");
      /* console.log("updatedExperience: ", updatedExperience); */
      setExperienceCards(updatedExperience);
      setexperienceDialog(false);
      setSubmitBtn(false);
      setOpenModal(false)
      setAiSuggestions([]);
      setCurrentIndex(null);
    }
  };

  console.log("content: ", content)

  const handleAiSuggestions = async () => {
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

    // Combine all 'text' fields into a single string with line breaks
    const combinedText = editContent.map(item => item.text).join('\n');

    console.log("COMBINED TEXT: ", combinedText)

    const jobTitle = experienceArr[currentIndex].jobTitle;

    if(!jobTitle) {
      toast("Please enter a job title");
      return;
    }

    const research = generatedResearch || storedResearch
    const payload = {
      description: inTailorMode ? jobDescription : "",
      userText: content,
      jobTitle,
      research: inTailorMode ? research : "",
    };

    const response = await generateExperience(payload);
    if(!response.data) {
      toast("Insuffient information, please consider adding more relevant information");
      return;
    }
    if(remainingCredits !== Infinity) {
        const remaining = remainingCredits - 1
        toast(`You have free ${remaining} AI  credits remaining`);
        await updateUser(user?.uid, "aiCredits", remaining)
      }
    setAiSuggestions(response.data)
    console.log("generatedExperiences: ", response);
  } catch (error) {
    console.error("Error generating AI suggestions:", error);
    // Handle additional error logging or UI updates here if needed
  } finally {
    setGenerating(false); // Ensure the generating state is reset
  }
};

  return (
    <div className="flex flex-col gap-3" key={`experience-${resumePageId}`}>
      {experienceArr.length === 0 && (
        <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
          Please enter an experience
        </span>
      )}
      {experienceCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={experienceCards[index].jobTitle}
          subText={`${experienceCards[index].location} ・ ${experienceCards[index].companyName}`}
          range={`${
            experienceCards[index].startDate !== "dd/mm/yyyy"
              ? experienceCards[index].startDate
              : ""
          }—${
            experienceCards[index].endDate !== "dd/mm/yyyy"
              ? experienceCards[index].endDate
              : ""
          }`}
          description={experienceCards[index].achievements}
          modalTitle={"Delete Work Experience?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this work experience.."
          editFunc={() => handleEditExperience(index)}
        />
      ))}

      {/* Render the experience dialogs */}
      {experienceDialog === true && submitBtn === true && (
        <form className="w-full flex flex-col gap-3">
          <div>
            <InputField
              label={"Job title"}
              name={"jobTitle"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"Senior Product Designer"}
              smallPlaceHolder
              register={register(`experience.${currentIndex}.jobTitle`, {
                required: "Job title is required.",
                onChange: (e) => {
                  debouncedHandleInputChange(
                    `experience.${currentIndex}.jobTitle`,
                    e.target.value
                  );
                },
              })}
            />
            {errors?.experience?.[currentIndex]?.jobTitle && (
              <p className="text-red-500 text-xs mt-1">
                {errors.experience[currentIndex].jobTitle.message}
              </p>
            )}
          </div>
          <div>
            <InputField
              label={"Company"}
              name={"company"}
              labelWeight="font-semibold"
              type={"text"}
              place_holder={"Ontario, CA"}
              smallPlaceHolder
              register={register(`experience.${currentIndex}.companyName`, {
                onChange: (e) => {
                  debouncedHandleInputChange(
                    `experience.${currentIndex}.companyName`,
                    e.target.value
                  );
                },
              })}
            />
          </div>
          <div>
            <InputField
              label={"Location"}
              name={"location"}
              labelWeight="font-semibold"
              type={"text"}
              place_holder={"Ontario, CA"}
              smallPlaceHolder
              register={register(`experience.${currentIndex}.location`, {
                onChange: (e) => {
                  debouncedHandleInputChange(
                    `experience.${currentIndex}.location`,
                    e.target.value
                  );
                },
              })}
            />
          </div>
          <DateFieldWithToggle
            label={"Currently working in this role"}
            fieldNameAndIndex={`experience.${currentIndex}`}
          />

          <div className="relative">
            <DynamicQuillTextArea
              onContentChange={debouncedHandleContentChange}
              name={"achievements"}
              label={"Achievements"}
              setOpenModal={setOpenModal}
              openModal={openModal}
              description={"Write 2-4 lines about your achievements"}
              AiSuggestions={AiSuggestions}
              userText={userText}
              editContent={editContent}
              selectableSuggestions="multiple"
              section="experience"
            />
            {error && (
              <p className="text-red-500 text-xs mt-1">This is required</p>
            )}
          </div>
          {(isMobile || openModal) && (
            <TipsAndGenerate
              loading={generating}
              setOpenModal={setOpenModal}
              action={handleAiSuggestions}
            />
          )}

          <AddSectionBtn
            onClick={onSubmit}
            submitBtn={submitBtn}
            formBtn
            submitText={"Add experience"}
          />
        </form>
      )}
      <AddSectionBtn onClick={handleAddExperience} submitBtn={submitBtn} />
    </div>
  );
};

export default WorkingExperience;
