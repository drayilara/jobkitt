import InputField from "@/app/components/shared/InputField";
import { useState } from "react";
import DateFieldWithToggle from "./DateFieldWithToggle";
import AddSectionBtn from "./AddSectionBtn";
import FieldPreview from "./FieldPreview";
import dynamic from "next/dynamic";

const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);

const Project = ({ register, handleSubmit, setValue }) => {
  const [content, setContent] = useState("");
  const [submitBtn, setSubmitBtn] = useState(true);
  const [projectCards, setProjectCards] = useState([]);
  const [showForm, setShowForm] = useState(true);
  const [editContent, setEditContent] = useState("");
  //for quill js
  const handleContentChange = (newContent) => {
    setContent(newContent);
  };

  //to remove preview card
  const handleRemoveCard = (indexToRemove) => {
    setProjectCards((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
  };

  const onSubmit = (data: any) => {
    const field = {
      projectTitle: data.projectTitle.trim(),
      toolsUsed: data.toolsUsed.trim(),
      projectStartDate: data.projectStartDate.trim(),
      projectEndDate: data.projectEndDate.trim(),
      url: data.url.trim(),
      projectDescription: content,
    };
    setProjectCards((prev) => [...prev, field]);
    setShowForm(false);
    setSubmitBtn(false);
  };

  //editing
  const handleEditExperience = (index: number) => {
    setSubmitBtn(true);
    setShowForm(true);
    setValue("projectTitle", projectCards[index].projectTitle);
    setValue("toolsUsed", projectCards[index].toolsUsed);
    setValue("projectStartDate", projectCards[index].projectStartDate);
    setValue("projectEndDate", projectCards[index].projectEndDate);
    setValue("url", projectCards[index].url);
    setEditContent(projectCards[index].projectDescription);
    setProjectCards((prev) => prev.filter((_, index) => index !== index));
  };

  return (
    <section className="w-full flex flex-col gap-3">
      {projectCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={projectCards[index].projectTitle}
          subText={`${projectCards[index].toolsUsed} ・ ${projectCards[index].url} `}
          range={`${
            projectCards[index].projectStartDate !== "dd/mm/yyyy"
              ? projectCards[index].projectStartDate
              : ""
          } — ${
            projectCards[index].projectEndDate !== "dd/mm/yyyy"
              ? projectCards[index].projectEndDate
              : "Present"
          } `}
          description={projectCards[index].projectDescription}
          modalTitle={"Delete Project?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this project.."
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
              label={"Project Title"}
              name={"projectTitle"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"Project..."}
              smallPlaceHolder
              register={register("projectTitle")}
            />
          </div>
          <div className="relative">
            <DynamicQuillTextArea
              onContentChange={handleContentChange}
              name={"projectDescription"}
              label={"Project Description"}
              aiButton={false}
              editContent={editContent}
            />
          </div>
          <div className="flex gap-3">
            <InputField
              label={"Tools Used"}
              name={"toolsUsed"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Figma"}
              smallPlaceHolder
              register={register("toolsUsed")}
            />
            <InputField
              label={"URL"}
              name={"url"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. bit.ly/figma.com"}
              smallPlaceHolder
              register={register("url")}
            />
          </div>
          <DateFieldWithToggle
            label={"Currently working on this project"}
            startDateRegister={register("projectStartDate")}
            endDateRegister={register("projectEndDate")}
            startDateName={"projectStartDate"}
            endDateName={"projectEndDate"}
            setValue={setValue}
          />
          <AddSectionBtn onClick={() => {}} submitBtn={submitBtn} formBtn />
        </form>
      )}
      {/* Button to add a new project */}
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

export default Project;
