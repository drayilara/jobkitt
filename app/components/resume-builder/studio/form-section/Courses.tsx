import { useState, useEffect } from "react";
import InputField from "@/app/components/shared/InputField";
import CustomDatePicker from "@/app/components/shared/CustomDatePicker";
import AddSectionBtn from "./AddSectionBtn";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import FieldPreview from "./FieldPreview";
import { sortByDate } from "@/app/lib/dateSorter";

const Courses = () => {
  const {
    form: { register, setValue, getValues, reset },
    courseCards,
    setCourseCards,
    resumePageId,
  } = useResumeBuilder();

  const courseArr = getValues("courses");
  const [showForm, setShowForm] = useState(courseCards.length === 0);
  const [submitBtn, setSubmitBtn] = useState(courseCards.length === 0);
  const [currentIndex, setCurrentIndex] = useState(
    courseArr.length !== 0 ? courseArr.length - 1 : courseArr.length
  );

  const handleAddCourse = () => {
    const newCourse = {
      courseName: "",
      instituition: "",
      certificateURL: "",
      completionDate: "",
    };

    const updatedCourse = [...courseArr, newCourse];
    setValue("courses", updatedCourse);
    setCurrentIndex(updatedCourse.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleEditCourse = (index) => {
    const selectedCourse = courseCards[index];
    setCurrentIndex(index);
    // Pre-fill form fields with safe fallbacks
    setValue(`courses.${index}.courseName`, selectedCourse.courseName || "");
    setValue(`courses.${index}.instituition`, selectedCourse.instituition || "");
    setValue(`courses.${index}.completionDate`, selectedCourse.completionDate);
    setValue(`courses.${index}.certificateURL`, selectedCourse.certificateURL || "");

    // Remove the old card and open form in edit mode
    setCourseCards((prev) => prev.filter((_, idx) => idx !== index));
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = courseCards.filter((_, index) => index !== indexToRemove);
    setCourseCards(updatedCards);
    const currentValues = getValues();
    const updatedValues = { ...currentValues, courses: updatedCards };
    reset(updatedValues); // Ensure form state is in sync
  };

  const onSubmit = () => {
    const updatedCourse = getValues("courses");
        const sortedCourse = sortByDate(updatedCourse , "completionDate");
        console.log("Sorted Courses: ", sortedCourse);
        setValue("courses", sortedCourse);
    setCourseCards(sortedCourse);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
  };

  useEffect(() => {
    const defaultCourses = getValues("courses");
    console.log("DefaultCourses: ", defaultCourses);

    // Check if any object in the array has a truthy field
    const hasTruthyField = defaultCourses.some((course) =>
      Object.values(course).some((value) => !!value)
    );

    console.log("Course has truthy field: ", hasTruthyField)

    if (hasTruthyField) {
      setCourseCards(defaultCourses);
      setShowForm(false);
      setSubmitBtn(false);
    } else if (defaultCourses.length > 0) {
      // If array is not empty but all fields are empty
      setCourseCards([]);
      setShowForm(true);
      setSubmitBtn(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumePageId, courseArr, getValues]);

  return (
    <section className="w-full flex flex-col gap-3">
      {courseArr.length === 0 && (
        <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
          Please enter some courses
        </span>
      )}
      
      {courseCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={courseCards[index].courseName || ""}
          subText={`${courseCards[index].instituition || ""}`}
          range={`${
            courseCards[index].completionDate && courseCards[index].completionDate !== "dd/mm/yyyy"
              ? courseCards[index].completionDate
              : ""
          }`}
          description={courseCards[index].certificateURL || ""}
          modalTitle={"Delete Course?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed..."
          editFunc={() => handleEditCourse(index)}
          mapped={false}
        />
      ))}

      {showForm && (
        <form className="w-full flex flex-col gap-3">
          <div className="flex gap-3">
            <InputField
              label={"Name"}
              name={"courseName"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Design System"}
              smallPlaceHolder
              register={register(`courses.${currentIndex}.courseName`)}
            />
            <InputField
              label={"Instituition"}
              name={"instituition"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Udemy"}
              smallPlaceHolder
              register={register(`courses.${currentIndex}.instituition`)}
            />
          </div>
          <div className="flex gap-3">
            <div className="basis-1/2">
              <InputField
                label={"Certificate URL"}
                name={"certificateURL"}
                type={"text"}
                labelWeight="font-semibold"
                place_holder={"e.g. rise.jkx.com"}
                smallPlaceHolder
                register={register(`courses.${currentIndex}.certificateURL`)}
              />
            </div>
            <div className="basis-1/2">
              <CustomDatePicker
                label={"Completion Date"}
                register={register(`courses.${currentIndex}.completionDate`)}
                name={`courses.${currentIndex}.completionDate`}
                setValue={setValue}
              />
            </div>
          </div>

          <AddSectionBtn
            onClick={onSubmit}
            submitBtn={submitBtn}
            formBtn
            submitText="Add Course" // Updated text
          />
        </form>
      )}
      {!showForm && (
        <AddSectionBtn onClick={handleAddCourse} submitBtn={submitBtn} />
      )}
    </section>
  );
};

export default Courses;
