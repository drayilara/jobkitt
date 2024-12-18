import { useState } from "react";
import AddSectionBtn from "./AddSectionBtn";
import InputField from "@/app/components/shared/InputField";
import DateFieldWithToggle from "./DateFieldWithToggle";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import TipsAndGenerate from "./Tips";
import FieldPreview from "./FieldPreview";
import dynamic from "next/dynamic";
import useIsMobile from "@/app/hooks/useIsMobile";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import debounce from "lodash/debounce";
import { stripHTMLTags } from "./FormIcons";

const AiSuggestions = [
  {
    text: "Creative and detail-oriented Product Designer with expertise in crafting user-centered designs for web and mobile platforms. Skilled in UX research, prototyping, and delivering intuitive interfaces that drive engagement. Experienced in collaborating with cross-functional teams to bring ideas to life and solve complex problems. Passionate about creating seamless user experiences that align with business goals.",
    match: "98%",
  },
  {
    text: "Results-driven Senior Product Designer with over 7 years of Summarycrafting user-centered designs for SaaS, e-commerce, and fintech platforms. Skilled in design systems, prototyping, and user research, with a proven track record of delivering impactful solutions that enhance user satisfaction and business growth. Adept at collaborating with cross-functional teams to create innovative and scalable products.",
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

const EducationSummary = () => {
  const {
    form: {
      register,
      setValue,
      getValues,
      formState: { errors },
    },
    debouncedHandleInputChange,
    summaryCards,
    setSummaryCards,
  } = useResumeBuilder();
  const educationArr = getValues("education");
  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const [submitBtn, setSubmitBtn] = useState(summaryCards.length === 0);
  const [showForm, setShowForm] = useState(summaryCards.length === 0);
  const [editContent, setEditContent] = useState("");
  const [currentIndex, setCurrentIndex] = useState(
    educationArr.length != 0 ? educationArr.length - 1 : educationArr.length
  );
  const isMobile = useIsMobile();

  //Degree dropdown options
  const options = [
    {
      label: "Bsc",
      icon: "",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Bsc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Msc",
      icon: "",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Msc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Phd",
      icon: "",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Phd"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];

  const handleContentChange = (newContent) => {
    setContent(newContent);
    const cleanedContent = newContent.replace(/<\/?ol[^>]*>/g, ""); // Remove <ol> and </ol> tags
    const segments = cleanedContent
      .split(/<\/?li[^>]*>|<br\s*\/?>|<\/?p[^>]*>/i) // Split content into segments based on <li>, <br>, and <p> tags
      .map((segment) => segment.trim())
      .filter((segment) => segment !== "");
    const achievements = segments.map((segment) => ({
      text: stripHTMLTags(segment),
      html: segment,
    }));
    setValue(`education.${currentIndex}.achievements`, achievements);
  };
  const debouncedHandleContentChange = debounce(handleContentChange, 300);
  const handleAddSummary = () => {
    const newSummary = {
      institution: "",
      fieldOfStudy: "",
      startDate: "dd/mm/yyyy",
      graduationDate: "dd/mm/yyyy",
      degree: "",
      grade: "",
      achievements: [{ text: "", html: "" }],
    };
    const updatedSummary = [...summaryCards, newSummary]; // Add the new Summary to the existing array
    setValue("education", updatedSummary);
    setCurrentIndex(updatedSummary.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
    setUserText("");
    setOpenModal(false);
  };

  const handleEditSummary = (index) => {
    const selectedSummary = summaryCards[index];
    const editContent = selectedSummary.achievements
      .map((achievement) => achievement.text)
      .join(" ");
    setCurrentIndex(index);
    setValue(`education.${index}.institution`, selectedSummary.institution);
    setValue(`education.${index}.fieldOfStudy`, selectedSummary.fieldOfStudy);
    setValue(`education.${index}.startDate`, selectedSummary.startDate);
    setValue(
      `education.${index}.graduationDate`,
      selectedSummary.graduationDate
    );
    setValue(`education.${index}.degree`, selectedSummary.degree);
    setValue(`education.${index}.grade`, selectedSummary.grade);
    setEditContent(editContent);
    setSummaryCards((prev) => prev.filter((_, idx) => idx !== index));
    // Open form in edit mode
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = summaryCards.filter(
      (_, index) => index !== indexToRemove
    );
    setSummaryCards(updatedCards);
    setValue("education", updatedCards);
  };

  const onSubmit = () => {
    const updatedSummary = getValues("education");
    setSummaryCards(updatedSummary);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
  };

  return (
    <section className="w-full flex flex-col gap-3">
      {summaryCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={summaryCards[index].fieldOfStudy}
          subText={`${summaryCards[index].institution} ・ ${summaryCards[index].grade} CGPA ・ ${summaryCards[index].degree}`}
          range={`${
            summaryCards[index].startDate !== "dd/mm/yyyy"
              ? summaryCards[index].startDate
              : ""
          } — ${
            summaryCards[index].graduationDate !== "dd/mm/yyyy"
              ? summaryCards[index].graduationDate
              : ""
          }`}
          description={summaryCards[index].achievements}
          modalTitle={"Delete Education Summary?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this summary.."
          editFunc={() => handleEditSummary(index)}
        />
      ))}

      {showForm && (
        <form className="w-full flex flex-col gap-3">
          <div>
            <InputField
              label={"Institution Name"}
              name={"institution"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Caltech.."}
              smallPlaceHolder
              register={register(`education.${currentIndex}.institution`, {
                required: true,
              })}
            />
            {errors?.education?.[currentIndex]?.institution && (
              <p className="text-red-500 text-xs mt-1">This is required</p>
            )}
          </div>
          <div>
            <InputField
              label={"Field of Study"}
              name={"fieldOfStudy"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Software Engineering"}
              smallPlaceHolder
              register={register(`education.${currentIndex}.fieldOfStudy`, {
                required: "Job title is required.",
                onChange: (e) => {
                  debouncedHandleInputChange(
                    `education.${currentIndex}.fieldOfStudy`,
                    e.target.value
                  );
                },
              })}
            />
            {errors?.education?.[currentIndex]?.fieldOfStudy && (
              <p className="text-red-500 text-xs mt-1">This is required</p>
            )}
          </div>

          <DateFieldWithToggle
            label={"Currently pursuing"}
            fieldNameAndIndex={`education.${currentIndex}`}
            endDate={false}
            EndDateLabel="Graduation Date"
          />
          <div className="flex gap-3">
            <OptionsDropdown
              trigger={
                <div className="w-full">
                  <InputField
                    label={"Degree"}
                    name={"degree"}
                    type={"text"}
                    rightIconPath="/assets/icons/Down.svg"
                    labelWeight="font-semibold"
                    place_holder={"e.g. Bsc..."}
                    smallPlaceHolder
                    register={register(`education.${currentIndex}.degree`, {
                      required: true,
                    })}
                  />
                  {errors?.education?.[currentIndex]?.degree && (
                    <p className="text-red-500 text-xs mt-1">
                      This is required
                    </p>
                  )}
                </div>
              }
              options={options}
              highlightTrigger={false}
              orientation="right"
              triggerHandler={() => console.log("Trigger clicked")}
              wFull="w-full"
            />
            <InputField
              label={"Grade"}
              name={"grade"}
              type={"text"}
              labelWeight="font-semibold mb-1"
              place_holder={"e.g. 5.0"}
              smallPlaceHolder
              register={register(`education.${currentIndex}.grade`)}
            />
          </div>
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
          </div>
          {(isMobile || openModal) && (
            <TipsAndGenerate
              setUserText={setUserText}
              content={content}
              textCta="Here are some examples of excellent educational summaries"
              setOpenModal={setOpenModal}
            />
          )}
          <AddSectionBtn onClick={onSubmit} submitBtn={submitBtn} formBtn />
        </form>
      )}

      {!showForm && (
        <AddSectionBtn onClick={handleAddSummary} submitBtn={submitBtn} />
      )}
    </section>
  );
};

export default EducationSummary;
