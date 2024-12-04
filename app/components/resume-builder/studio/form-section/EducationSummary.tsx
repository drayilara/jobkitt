import { useState } from "react";
import AddSectionBtn from "./AddSectionBtn";
import InputField from "@/app/components/shared/InputField";
import DateFieldWithToggle from "./DateFieldWithToggle";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import TipsAndGenerate from "./Tips";
import FieldPreview from "./FieldPreview";
import dynamic from "next/dynamic";
import useIsMobile from "@/app/hooks/useIsMobile";

const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);

const EducationSummary = ({ register, error = "", handleSubmit, setValue }) => {
  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const [submitBtn, setSubmitBtn] = useState(true);
  const [summaryCards, setSummaryCards] = useState([]);
  const [showForm, setShowForm] = useState(true);
  const [editContent, setEditContent] = useState("");
  const isMobile = useIsMobile();

  //Degree dropdown options
  const options = [
    {
      label: "Bsc",
      icon: "",
      onClick: () => setValue("degree", "Bsc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Msc",
      icon: "",
      onClick: () => setValue("degree", "Msc"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
    {
      label: "Phd",
      icon: "",
      onClick: () => setValue("degree", "Phd"),
      styles: "text-jkitt-dark-300 hover:text-gray-800",
    },
  ];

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

  //for quill js
  const handleContentChange = (newContent) => {
    setContent(newContent);
  };

  //to remove preview card
  const handleRemoveCard = (indexToRemove: number) => {
    setSummaryCards((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  };

  //submitting form
  const onSubmit = (data: any) => {
    const field = {
      institutionName: data.institutionName.trim(),
      fieldOfStudy: data.fieldOfStudy.trim(),
      graduationDate: data.graduationDate.trim(),
      degree: data.degree.trim(),
      grade: data.grade.trim(),
      achievements: content,
    };
    setSummaryCards((prev) => [...prev, field]);
    setShowForm(false);
    setSubmitBtn(false);
  };

  //editing
  const handleEditExperience = (index: number) => {
    setSubmitBtn(true);
    setShowForm(true);
    setValue("institutionName", summaryCards[index].institutionName);
    setValue("fieldOfStudy", summaryCards[index].fieldOfStudy);
    setValue("graduationDate", summaryCards[index].graduationDate);
    setValue("degree", summaryCards[index].degree);
    setValue("grade", summaryCards[index].grade);
    setEditContent(summaryCards[index].achievements);
    setSummaryCards((prev) => prev.filter((_, index) => index !== index));
  };

  return (
    <section className="w-full flex flex-col gap-3">
      {summaryCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={summaryCards[index].fieldOfStudy}
          subText={`${summaryCards[index].institutionName} ・ ${summaryCards[index].grade} CGPA`}
          range={`${
            summaryCards[index].graduationDate !== "dd/mm/yyyy"
              ? summaryCards[index].graduationDate
              : "Present"
          } — ${summaryCards[index].degree}`}
          description={summaryCards[index].achievements}
          modalTitle={"Delete Education Summary?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this summary.."
          editFunc={() => handleEditExperience(index)}
        />
      ))}

      {showForm && (
        <form
          className="w-full flex flex-col gap-3"
          onSubmit={handleSubmit(onSubmit)}
        >
          {" "}
          <div>
            <InputField
              label={"Institution Name"}
              name={"institutionName"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Caltech.."}
              smallPlaceHolder
              register={register("institutionName")}
            />
          </div>
          <div>
            <InputField
              label={"Field of Study"}
              name={"fieldOfStudy"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Software Engineering"}
              smallPlaceHolder
              register={register("fieldOfStudy")}
            />
          </div>
          <DateFieldWithToggle
            label={"Currently pursuing"}
            startDateRegister={null}
            endDateRegister={register("graduationDate")}
            startDateName={null}
            endDateName={"graduationDate"}
            showStateState={false}
            EndDateLabel="Graduation Date"
            marginBottom="mb-[12px]"
            setValue={setValue}
            input={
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
                      register={register("degree")}
                    />
                  </div>
                }
                options={options}
                highlightTrigger={false}
                orientation="right"
                triggerHandler={() => console.log("Trigger clicked")}
                wFull="w-full"
              />
            }
          />
          <InputField
            label={"Grade"}
            name={"grade"}
            type={"text"}
            labelWeight="font-semibold"
            place_holder={"e.g. 5.0"}
            smallPlaceHolder
            register={register("grade")}
          />
          <div className="relative">
            <DynamicQuillTextArea
              onContentChange={handleContentChange}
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
          <AddSectionBtn onClick={() => {}} submitBtn={submitBtn} formBtn />
        </form>
      )}

      {/* Button to add a new summary */}
      {!showForm && (
        <AddSectionBtn
          onClick={() => {
            setShowForm(true);
            setSubmitBtn(true);
          }}
          submitBtn={submitBtn}
        />
      )}
    </section>
  );
};

export default EducationSummary;
