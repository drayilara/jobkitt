import InputField from "@/app/components/shared/InputField";
import { useState } from "react";
import DateFieldWithToggle from "./DateFieldWithToggle";
import AddSectionBtn from "./AddSectionBtn";
import FieldPreview from "./FieldPreview";
import dynamic from "next/dynamic";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);

const Project = () => {
  const {
    form: { register, setValue, getValues },
  } = useResumeBuilder();
  const projectArr = getValues("projects");
  const [content, setContent] = useState("");
  const [submitBtn, setSubmitBtn] = useState(true);
  const [projectCards, setProjectCards] = useState([]);
  const [showForm, setShowForm] = useState(true);
  const [editContent, setEditContent] = useState("");
  const [currentIndex, setCurrentIndex] = useState(projectArr.length - 1);

  const handleContentChange = (newContent) => {
    setContent(newContent);
    setValue(
      `projects.${currentIndex}.projectDescription.text`,
      newContent.replace(/<\/?[^>]+(>|$)/g, "")
    );
    setValue(`projects.${currentIndex}.projectDescription.html`, newContent);
  };

  const handleAddProject = () => {
    const newProject = {
      projectTitle: "",
      toolsUsed: "",
      startDate: "dd/mm/yyyy",
      endDate: "dd/mm/yyyy",
      url: "",
      projectDescription: {
        text: "",
        html: "",
      },
    };
    // Add the new Project to the existing array
    const updatedProject = [...projectCards, newProject];
    setValue("projects", updatedProject);
    setCurrentIndex(updatedProject.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleEditProject = (index) => {
    const selectedProject = projectCards[index];
    setCurrentIndex(index);
    // Pre-fill form fields
    setValue(`projects.${index}.projectTitle`, selectedProject.projectTitle);
    setValue(`projects.${index}.toolsUsed`, selectedProject.toolsUsed);
    setValue(`projects.${index}.startDate`, selectedProject.startDate);
    setValue(`projects.${index}.endDate`, selectedProject.endDate);
    setValue(`projects.${index}.url`, selectedProject.url);
    setEditContent(selectedProject.projectDescription.html);
    setProjectCards((prev) => prev.filter((_, idx) => idx !== index));
    // Open form in edit mode
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = projectCards.filter(
      (_, index) => index !== indexToRemove
    );
    setProjectCards(updatedCards);
    setValue("projects", updatedCards);
  };

  const onSubmit = () => {
    const updatedProject = getValues("projects");
    setProjectCards(updatedProject);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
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
            projectCards[index].startDate !== "dd/mm/yyyy"
              ? projectCards[index].startDate
              : ""
          } — ${
            projectCards[index].endDate !== "dd/mm/yyyy"
              ? projectCards[index].endDate
              : "Present"
          } `}
          description={projectCards[index].projectDescription.html}
          modalTitle={"Delete Project?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this project.."
          editFunc={() => handleEditProject(index)}
        />
      ))}
      {showForm && (
        <form className="w-full flex flex-col gap-3">
          <div>
            <InputField
              label={"Project Title"}
              name={"projectTitle"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"Project..."}
              smallPlaceHolder
              register={register(`projects.${currentIndex}.projectTitle`)}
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
              register={register(`projects.${currentIndex}.toolsUsed`)}
            />
            <InputField
              label={"URL"}
              name={"url"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. bit.ly/figma.com"}
              smallPlaceHolder
              register={register(`projects.${currentIndex}.url`)}
            />
          </div>
          <DateFieldWithToggle
            label={"Currently working on this project"}
            fieldNameAndIndex={`projects.${currentIndex}`}
          />
          <AddSectionBtn onClick={onSubmit} submitBtn={submitBtn} formBtn />
        </form>
      )}
      {/* Button to add a new project */}
      {!showForm && (
        <AddSectionBtn onClick={handleAddProject} submitBtn={submitBtn} />
      )}
    </section>
  );
};

export default Project;
