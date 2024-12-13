import { useState } from "react";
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

//comes from backend
const AiSuggestions = [
  {
    text: "Creative and detail-oriented Product Designer with expertise in crafting user-centered designs for web and mobile platforms. Skilled in UX research, prototyping, and delivering intuitive interfaces that drive engagement. Experienced in collaborating with cross-functional teams to bring ideas to life and solve complex problems. Passionate about creating seamless user experiences that align with business goals.",
    match: "98%",
  },
  {
    text: "Results-driven Senior Product Designer with over 7 years of experience crafting user-centered designs for SaaS, e-commerce, and fintech platforms. Skilled in design systems, prototyping, and user research, with a proven track record of delivering impactful solutions that enhance user satisfaction and business growth. Adept at collaborating with cross-functional teams to create innovative and scalable products.",
    match: "80%",
  },
];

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
    },
    experienceCards,
    setExperienceCards,
    debouncedHandleInputChange,
  } = useResumeBuilder();

  const experienceArr = getValues("experience");

  const [experienceDialog, setexperienceDialog] = useState(
    experienceCards.length === 0
  );
  const [submitBtn, setSubmitBtn] = useState(experienceCards.length === 0);
  const [editContent, setEditContent] = useState("");
  const [content, setContent] = useState("");
  const [userText, setUserText] = useState(content);
  const [openModal, setOpenModal] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(
    experienceArr.length != 0 ? experienceArr.length - 1 : experienceArr.length
  );
  const [error, setError] = useState(false);
  const isMobile = useIsMobile();

  const handleContentChange = (newContent) => {
    setError(false);
    setContent(newContent);
    const cleanedContent = newContent.replace(/<\/?ol[^>]*>/g, ""); // Remove <ol> and </ol> tags
    const segments = cleanedContent
      .split(/<\/?li[^>]*>|<br\s*\/?>|<\/?p[^>]*>/i) // Split content into segments based on <li>, <br>, and <p> tags
      .map((segment) => segment.trim())
      .filter((segment) => segment !== "");
    const achievements = segments.map((segment) => ({
      // Map to achievements array
      text: stripHTMLTags(segment),
      html: segment,
    }));
    setValue(`experience.${currentIndex}.achievements`, achievements);
  };
  const debouncedHandleContentChange = debounce(handleContentChange, 300);

  const handleAddExperience = () => {
    const newExperience = {
      jobTitle: "",
      location: "",
      startDate: "dd/mm/yyyy",
      endDate: "dd/mm/yyyy",
      achievements: [{ text: "", html: "" }],
    };
    const updatedExperience = [...experienceCards, newExperience]; // Add the new experience to the existing array
    setValue("experience", updatedExperience);
    setCurrentIndex(updatedExperience.length - 1);
    setexperienceDialog(true);
    setSubmitBtn(true);
    setUserText("");
    setOpenModal(false);
  };

  const handleEditExperience = (index) => {
    const selectedExperience = experienceCards[index];
    const editContent = selectedExperience.achievements
      .map((achievement) => achievement.text) // Extract the `text` property
      .filter((text) => text.trim() !== "") // Remove empty or whitespace-only strings
      .join(" ");
    setCurrentIndex(index);
    // Pre-fill form fields
    setValue(`experience.${index}.jobTitle`, selectedExperience.jobTitle);
    setValue(`experience.${index}.company`, selectedExperience.company);
    setValue(`experience.${index}.location`, selectedExperience.location);
    setValue(`experience.${index}.startDate`, selectedExperience.startDate);
    setValue(`experience.${index}.endDate`, selectedExperience.endDate);
    setEditContent(editContent);
    setExperienceCards((prev) => prev.filter((_, idx) => idx !== index));
    setexperienceDialog(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = experienceCards.filter(
      (_, index) => index !== indexToRemove
    );
    setExperienceCards(updatedCards);
    setValue("experience", updatedCards);
  };

  const onSubmit = () => {
    if (content.length === 0) {
      setError(true);
    } else {
      const updatedExperience = getValues("experience");
      setExperienceCards(updatedExperience);
      setexperienceDialog(false);
      setSubmitBtn(false);
      setCurrentIndex(null);
    }
  };

  return (
    <div className="flex flex-col gap-3">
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
          subText={`${experienceCards[index].location} ・ ${experienceCards[index].company}`}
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
              <p className="text-red-500 text-xs mt-1">This is required</p>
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
              register={register(`experience.${currentIndex}.company`, {
                onChange: (e) => {
                  debouncedHandleInputChange(
                    `experience.${currentIndex}.company`,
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
            />
            {error && (
              <p className="text-red-500 text-xs mt-1">This is required</p>
            )}
          </div>
          {(isMobile || openModal) && (
            <TipsAndGenerate
              setUserText={setUserText}
              content={content}
              setOpenModal={setOpenModal}
            />
          )}

          <AddSectionBtn onClick={onSubmit} submitBtn={submitBtn} formBtn />
        </form>
      )}
      <AddSectionBtn onClick={handleAddExperience} submitBtn={submitBtn} />
    </div>
  );
};

export default WorkingExperience;
