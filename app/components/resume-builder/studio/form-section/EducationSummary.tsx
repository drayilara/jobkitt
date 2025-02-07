import { useState, useEffect, useRef } from "react";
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
import { sortByDate } from "@/app/lib/dateSorter";

const AiSuggestions = [
  {
    text: "Creative and detail-oriented Product Designer with expertise...",
    match: "98%",
  },
  {
    text: "Results-driven Senior Product Designer with over 7 years...",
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
      reset,
    },
    debouncedHandleInputChange,
    summaryCards,
    setSummaryCards,
    resumePageId,
    template,
  } = useResumeBuilder();

  const educationArr = getValues("education");

  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const [showForm, setShowForm] = useState(summaryCards.length === 0);
  const [submitBtn, setSubmitBtn] = useState(summaryCards.length === 0);
  const [editContent, setEditContent] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(
    educationArr.length !== 0 ? educationArr.length - 1 : educationArr.length
  );
  const isMobile = useIsMobile();

  const options = [
    {
      label: "Bsc",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Bsc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Msc",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Msc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Phd",
      onClick: () => setValue(`education.${currentIndex}.degree`, "Phd"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];

  const handleContentChange = (newContent) => {
    setContent(newContent);
    const cleanedContent = newContent.replace(/<\/?ol[^>]*>/g, ""); // Remove <ol> and </ol> tags
    const segments = cleanedContent
      .split(/(?=<li[^>]*>)|<br\s*\/?>|<\/?p[^>]*>/i) // Retain <li> while splitting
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
      startDate: "",
      graduationDate: "",
      degree: "",
      grade: "",
      achievements: [{ text: "", html: "" }],
    };

    const updatedSummary = [...educationArr, newSummary];
    setValue("education", updatedSummary);
    setCurrentIndex(updatedSummary.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
    setUserText("");
    setOpenModal(false);
    setEditContent([]);
  };

  const handleEditSummary = (index) => {
    const selectedSummary = summaryCards[index];
    const editContent = selectedSummary.achievements || [
      { text: "", html: "" },
    ];
    setCurrentIndex(index);

    // Pre-fill fields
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
    setSummaryCards([]);
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = summaryCards.filter(
      (_, index) => index !== indexToRemove
    );
    setSummaryCards(updatedCards);
    const currentValues = getValues();
    const updatedValues = { ...currentValues, education: updatedCards };
    reset(updatedValues); // Ensure form state is updated
  };

  const onSubmit = () => {
    // If needed, ensure content is not empty:
    // if (content.length === 0) {
    //   // handle error
    // }

    const updatedSummary = getValues("education");
    console.log("Updated Summary: ", updatedSummary);
    const sortedEducation = sortByDate(updatedSummary , "graduationDate", "startDate");
    setValue("education", sortedEducation);
    setSummaryCards(updatedSummary);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
  };

  useEffect(() => {
const timeout = setTimeout(() => {
  const defaultEducation = getValues("education");


  const hasTruthyField = defaultEducation.some((education) =>
    Object.values(education).some((value) => {
      if (Array.isArray(value)) {
        return value.some((achievement) =>
          Object.values(achievement).some(
            (achievementValue) => !!achievementValue
          )
        );
      }
      return !!value;
    })
  );

  if (hasTruthyField) {
    setSummaryCards(defaultEducation);
    setShowForm(false);
    setSubmitBtn(false);
  } else if (defaultEducation.length > 0) {

    setSummaryCards([]);
    setShowForm(true);
    setSubmitBtn(true);
  }
}, 1000);
return () => clearTimeout(timeout);
  }, [educationArr, resumePageId, getValues]); // Runs only on initial mount



  return (
    <section className="w-full flex flex-col gap-3" key={`education-summary-${resumePageId}`}>
      {educationArr.length === 0 && (
        <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
          Please enter your education
        </span>
      )}
      {summaryCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={summaryCards[index].fieldOfStudy}
          subText={`${summaryCards[index].institutionName} ・ ${summaryCards[index].grade} CGPA ・ ${summaryCards[index].degree}`}
          range={`${
            summaryCards[index].startDate
              ? summaryCards[index].startDate
              : ""
          } — ${
            summaryCards[index].graduationDate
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
              name={"institutionName"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Caltech.."}
              smallPlaceHolder
              register={register(`education.${currentIndex}.institutionName`, {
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
                required: "Field of Study is required.",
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
              section="education" 
              selectableSuggestions={""}            
              />
          </div>
          <AddSectionBtn
            onClick={onSubmit}
            submitBtn={submitBtn}
            formBtn
            submitText="Add Education"
          />
        </form>
      )}

      {!showForm && (
        <AddSectionBtn onClick={handleAddSummary} submitBtn={submitBtn} />
      )}
    </section>
  );
};

export default EducationSummary;
