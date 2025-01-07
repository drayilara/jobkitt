import { useState, useEffect } from "react";
import InputField from "@/app/components/shared/InputField";
import AddSectionBtn from "./AddSectionBtn";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import FieldPreview from "./FieldPreview";

const Reference = () => {
  const {
    form: { register, setValue, getValues, reset },
    referenceCards,
    setReferenceCards,
    resumePageId
  } = useResumeBuilder();

  const referenceArr = getValues("references");
  const [showForm, setShowForm] = useState(referenceCards.length === 0);
  const [submitBtn, setSubmitBtn] = useState(referenceCards.length === 0);
  const [currentIndex, setCurrentIndex] = useState(
    referenceArr.length !== 0 ? referenceArr.length - 1 : referenceArr.length
  );

  const handleAddReference = () => {
    const newReference = {
      name: "",
      title: "",
      company: "",
      email: "",
      phone: "",
    };
    const updatedReference = [...referenceArr, newReference];
    setValue("references", updatedReference);
    setCurrentIndex(updatedReference.length - 1);
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleEditReference = (index) => {
    const selectedReference = referenceCards[index];
    setCurrentIndex(index);

    // Pre-fill fields with safe fallbacks
    setValue(`references.${index}.name`, selectedReference.name || "");
    setValue(`references.${index}.title`, selectedReference.title || "");
    setValue(`references.${index}.company`, selectedReference.company || "");
    setValue(`references.${index}.email`, selectedReference.email || "");
    setValue(`references.${index}.phone`, selectedReference.phone || "");

    // Remove the old card and open form in edit mode
    setReferenceCards((prev) => prev.filter((_, idx) => idx !== index));
    setShowForm(true);
    setSubmitBtn(true);
  };

  const handleRemoveCard = (indexToRemove) => {
    const updatedCards = referenceCards.filter((_, index) => index !== indexToRemove);
    setReferenceCards(updatedCards);
    const currentValues = getValues();
    const updatedValues = { ...currentValues, references: updatedCards };
    reset(updatedValues); // Ensure form state is in sync
  };

  const onSubmit = () => {
    const updatedReference = getValues("references");
    setReferenceCards(updatedReference);
    setShowForm(false);
    setSubmitBtn(false);
    setCurrentIndex(null);
  };

  useEffect(() => {
    const defaultReferences = getValues("references");
    console.log("defaultReferences: ", defaultReferences);

    // Check if any object in the array has a truthy field
    const hasTruthyField = defaultReferences.some((ref) =>
      Object.values(ref).some((value) => !!value)
    );

    if (hasTruthyField) {
      setReferenceCards(defaultReferences);
      setShowForm(false);
      setSubmitBtn(false);
    } else if (defaultReferences.length > 0) {
      // If array is not empty but all fields are empty
      setReferenceCards([]);
      setShowForm(true);
      setSubmitBtn(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumePageId, referenceArr, getValues]);

  return (
    <section className="w-full flex flex-col gap-3">
      {referenceArr.length === 0 && (
        <span className="text-xs leading-[150%] text-jkitt-dark-100 font-medium">
          Please enter some references
        </span>
      )}

      {referenceCards.map((_, index) => (
        <FieldPreview
          key={index}
          handleRemoveCard={() => handleRemoveCard(index)}
          mainText={referenceCards[index].name || ""}
          subText={`${referenceCards[index].title || ""}`}
          range={`${referenceCards[index].email || ""} | ${referenceCards[index].phone || ""}`}
          description={referenceCards[index].company || ""}
          modalTitle={"Delete Reference?"}
          modalSubtext="By deleting this list you will lose all the data you have inputed..."
          editFunc={() => handleEditReference(index)}
          mapped={false}
        />
      ))}

      {showForm && (
        <form className="w-full flex flex-col gap-3">
          <div>
            <InputField
              label={"Name"}
              name={"name"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Lateef Jakande"}
              smallPlaceHolder
              register={register(`references.${currentIndex}.name`)}
            />
          </div>
          <div>
            <InputField
              label={"Title"}
              name={"title"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Line Manager"}
              smallPlaceHolder
              register={register(`references.${currentIndex}.title`)}
            />
          </div>
          <div>
            <InputField
              label={"Company"}
              name={"company"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. Radane"}
              smallPlaceHolder
              register={register(`references.${currentIndex}.company`)}
            />
          </div>
          <div>
            <InputField
              label={"Email"}
              name={"email"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. lateef@gmail.com"}
              smallPlaceHolder
              register={register(`references.${currentIndex}.email`)}
            />
          </div>
          <div>
            <InputField
              label={"PhoneNumber"}
              name={"phone"}
              type={"text"}
              labelWeight="font-semibold"
              place_holder={"e.g. 080135524313"}
              smallPlaceHolder
              register={register(`references.${currentIndex}.phone`)}
            />
          </div>
          <AddSectionBtn
            onClick={onSubmit}
            submitBtn={submitBtn}
            formBtn
            submitText="Add Reference" // Updated text
          />
        </form>
      )}

      {!showForm && (
        <AddSectionBtn onClick={handleAddReference} submitBtn={submitBtn} />
      )}
    </section>
  );
};

export default Reference;
