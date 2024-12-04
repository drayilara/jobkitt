import InputField from "@/app/components/shared/InputField";
import DateFieldWithToggle from "./DateFieldWithToggle";
import { useState } from "react";
import AddSectionBtn from "./AddSectionBtn";
import TipsAndGenerate from "./Tips";
import dynamic from "next/dynamic";
import useIsMobile from "@/app/hooks/useIsMobile";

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

const ExperienceDialog = ({
  register,
  error = "",
  submitBtn,
  setSubmitBtn,
  handleSubmit,
  setValue,
  setExperienceCards,
  editContent = null,
}) => {
  const [content, setContent] = useState("");
  const [openModal, setOpenModal] = useState(false);
  const [userText, setUserText] = useState(content);
  const isMobile = useIsMobile();

  const handleContentChange = (newContent) => {
    setContent(newContent);
  };

  const onSubmit = (data: any) => {
    const field = {
      jobTitle: data.jobTitle.trim(),
      location: data.location.trim(),
      workStartDate: data.workStartDate.trim(),
      workEndDate: data.workEndDate.trim(),
      achievements: content,
    };
    setExperienceCards((prev) => [...prev, field]);
    setSubmitBtn(false);
  };

  const handleAddExperience = () => {};
  return (
    <form
      className="w-full flex flex-col gap-3"
      onSubmit={handleSubmit(onSubmit)}
    >
      <div>
        <InputField
          label={"Job title"}
          name={"jobTitle"}
          type={"text"}
          labelWeight="font-semibold"
          place_holder={"Senior Product Designer"}
          smallPlaceHolder
          register={register("jobTitle", {
            required: true,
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
          register={register("location")}
        />
      </div>
      <DateFieldWithToggle
        label={"Currently working in this role"}
        startDateRegister={register("workStartDate")}
        endDateRegister={register("workEndDate")}
        startDateName={"workStartDate"}
        endDateName={"workEndDate"}
        setValue={setValue}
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
          setOpenModal={setOpenModal}
        />
      )}

      <AddSectionBtn
        onClick={handleAddExperience}
        submitBtn={submitBtn}
        formBtn
      />
    </form>
  );
};

export default ExperienceDialog;
