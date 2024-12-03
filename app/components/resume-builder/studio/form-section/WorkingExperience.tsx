import { useEffect, useState } from "react";
import AddSectionBtn from "./AddSectionBtn";
import ExperienceDialog from "./ExperienceDialog";
import FieldPreview from "./FieldPreview";

const WorkingExperience = ({
  register,
  error = "",
  handleSubmit,
  setValue,
}) => {
  const [experienceDialog, setexperienceDialog] = useState(false);
  const [experienceCards, setExperienceCards] = useState([]);
  const [submitBtn, setSubmitBtn] = useState(false);
  const [editContent, setEditContent] = useState("");

  const handleRemoveCard = (indexToRemove: number) => {
    setExperienceCards((prev) =>
      prev.filter((_, index) => index !== indexToRemove)
    );
    if (experienceCards.length === 0) {
      setexperienceDialog(false);
    }
  };

  const handleAddExperience = () => {
    setexperienceDialog(true);
    setSubmitBtn(true);
  };

  const handleEditExperience = (index: number) => {
    setexperienceDialog(true);
    setSubmitBtn(true);
    setValue("jobTitle", experienceCards[index].jobTitle);
    setValue("location", experienceCards[index].location);
    setValue("workStartDate", experienceCards[index].workStartDate);
    setValue("workEndDate", experienceCards[index].workEndDate);
    setEditContent(experienceCards[index].achievements);
    setExperienceCards((prev) => prev.filter((_, index) => index !== index));
  };

  return (
    <div className="flex flex-col gap-3">
      {experienceDialog === false && experienceCards.length === 0 && (
        <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
          Please enter an experience
        </span>
      )}

      {experienceCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={experienceCards[index].jobTitle}
          subText={experienceCards[index].location}
          range={`${
            experienceCards[index].workStartDate !== "dd/mm/yyyy"
              ? experienceCards[index].workStartDate
              : ""
          }—${
            experienceCards[index].workEndDate !== "dd/mm/yyyy"
              ? experienceCards[index].workEndDate
              : "Present"
          }`}
          description={experienceCards[index].achievements}
          modalTitle={"Delete Work Experience?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed for this work experience.."
          editFunc={() => handleEditExperience(index)}
        />
      ))}

      {/* Render the experience dialogs */}
      {experienceDialog === true && submitBtn === true && (
        <ExperienceDialog
          register={register}
          submitBtn={submitBtn}
          setSubmitBtn={setSubmitBtn}
          handleSubmit={handleSubmit}
          setValue={setValue}
          setExperienceCards={setExperienceCards}
          editContent={editContent}
        />
      )}
      {/* Button to add a new experience */}
      <AddSectionBtn onClick={handleAddExperience} submitBtn={submitBtn} />
    </div>
  );
};

export default WorkingExperience;
