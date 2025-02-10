import { useState, useEffect } from "react";
import InputField from "@/app/components/shared/InputField";
import DateFieldWithToggle from "./DateFieldWithToggle";
import AddSectionBtn from "./AddSectionBtn";
import FieldPreview from "./FieldPreview";
import dynamic from "next/dynamic";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import debounce from "lodash/debounce";
import { stripHTMLTags } from "./FormIcons";
import { sortByDate } from "@/app/lib/dateSorter";

const DynamicQuillTextArea = dynamic(
  () => import("@/app/components/shared/QuillTextArea"),
  {
    ssr: false,
    loading: () => <p className="text-xs font-semibold">Loading Editor...</p>,
  }
);

const Project = () => {
  const {
    form: { register, setValue, getValues, reset },
    projectCards,
    setProjectCards,
    resumePageId
  } = useResumeBuilder();

  const projectArr = getValues("projects");


  const [content, setContent] = useState("");
  const [submitBtn, setSubmitBtn] = useState(projectCards.length === 0);
  const [showForm, setShowForm] = useState(projectCards.length === 0);
  const [editContent, setEditContent] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(
    projectArr.length !== 0 ? projectArr.length - 1 : projectArr.length
  );

  // Handle content changes in Quill and update form fields
  const handleContentChange = (newContent) => {
    setContent(newContent);
    const textOnly = newContent.replace(/<\/?[^>]+(>|$)/g, "");
    setValue(`projects.${currentIndex}.description.text`, textOnly);
    setValue(`projects.${currentIndex}.description.html`, newContent);
  };
  const debouncedHandleContentChange = debounce(handleContentChange, 300);

  const handleAddProject = () => {
    const newProject = {
      projectTitle: "",
      toolsUsed: "",
      startDate: "",
      endDate: "",
      url: "",
      description: {
        text: "",
        html: "",
      },
    };
    const updatedProject = [...projectArr, newProject];
    // setValue("projects", updatedProject);
    setCurrentIndex(updatedProject.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
    setEditContent([]);
    setContent("");
  };

  const handleEditProject = (index) => {
    const selectedProject = projectCards[index];
    setCurrentIndex(index);

    // Pre-fill form fields safely, handling undefined values
    setValue(`projects.${index}.projectTitle`, selectedProject.projectTitle || "");
    setValue(`projects.${index}.toolsUsed`, selectedProject.toolsUsed || "");
    setValue(`projects.${index}.startDate`, selectedProject.startDate);
    setValue(`projects.${index}.endDate`, selectedProject.endDate);
    setValue(`projects.${index}.url`, selectedProject.url || "");

    // Safely handle description field
    const descHtml = selectedProject.description?.html || "";
    setEditContent(descHtml);
    setContent(descHtml);

    // Remove the old card and re-open form in edit mode
    setProjectCards([]);
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = projectCards.filter((_, index) => index !== indexToRemove);
    setProjectCards(updatedCards);
    const currentValues = getValues();
    const updatedValues = { ...currentValues, projects: updatedCards };
    reset(updatedValues); // Sync form state with updated projects array
  };

  const onSubmit = () => {
    const updatedProject = getValues("projects");
    const sortedProject = sortByDate(updatedProject , "endDate", "startDate");
    setValue("projects", sortedProject);
    setProjectCards(updatedProject);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
  };

  // On initial mount, check if there are truthy fields and set state accordingly
  useEffect(() => {
    const timeout = setTimeout(() => {
      const defaultProjects = getValues("projects");
          const hasTruthyField = defaultProjects.some((project) =>
            Object.values(project).some((value) => {
              if (value && typeof value === "object" && "html" in value) {
                // Check if description object has truthy fields
                return !!value.text || !!value.html;
              } else if (Array.isArray(value)) {
                // If the project structure changes and arrays are added, handle similarly here
                return value.some((item) => Object.values(item).some((val) => !!val));
              }
              return !!value;
            })
          );
      
          if (hasTruthyField) {
            setProjectCards(defaultProjects);
            setShowForm(false);
            setSubmitBtn(false);
          } else if (defaultProjects.length > 0) {
            // If array is not empty but all fields are empty
            setProjectCards([]);
            setShowForm(true);
            setSubmitBtn(true);
          }
    }, 1000);
    return () => clearTimeout(timeout);

  }, [getValues, setProjectCards,projectArr, resumePageId]);

  return (
    <section className="w-full flex flex-col gap-3">
      {projectArr.length === 0 && (
      <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
        Please enter some projects
      </span>
    )}

      {projectCards.map((project, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={project.projectTitle || ""}
          subText={`${project.toolsUsed || ""} ・ ${project.url || ""} `}
          range={`${
            project.startDate && project.startDate !== "dd-mm-yyyy"
              ? project.startDate
              : ""
          } — ${
            project.endDate && project.endDate !== "dd-mm-yyyy"
              ? project.endDate
              : "Present"
          } `}
          description={project.description?.html || ""}
          modalTitle={"Delete Project?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this project.."
          editFunc={() => handleEditProject(index)}
          mapped={false}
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
              onContentChange={debouncedHandleContentChange}
              name={"description"}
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
          <AddSectionBtn onClick={onSubmit} submitBtn={submitBtn} formBtn submitText="Add Project" />
        </form>
      )}

      {!showForm && <AddSectionBtn onClick={handleAddProject} submitBtn={submitBtn} />}
    </section>
  );
};

export default Project;
