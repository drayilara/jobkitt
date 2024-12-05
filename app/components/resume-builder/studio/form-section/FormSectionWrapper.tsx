"use client";
import { useState } from "react";
import FieldsWrapper from "./FieldsWrapper";
import Accordion from "./Accordion";
import BriefCase, {
  GraduateCapIcon,
  Info,
  Microscope,
  Ruler,
  SecurityUser,
  Telephone,
} from "./FormIcons";
import PersonalInfo from "./PersonalInfo";
import { useForm } from "react-hook-form";
import WorkingExperience from "./WorkingExperience";
import Skills from "./Skills";
import ProfessionalSummary from "./Professional";
import EducationSummary from "./EducationSummary";
import ContactInfo from "./ContactInfo";
import Project from "./Project";
import Courses from "./Courses";
import Reference from "./Reference";
import ResumeTailorIndicator from "../ResumeTailorIndicator";
import useIsMobile from "@/app/hooks/useIsMobile";
import { FaPen } from "react-icons/fa6";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const FormSectionWrapper = ({ setShowPreview = null }) => {
  const { form } = useResumeBuilder();
  const { handleSubmit, register, setValue, formState, watch } = form;
  const error = ["This is required"];
  const [expandField, setExpandField] = useState("importantFields");
  const isMobile = useIsMobile();
  const handlePreview = () => {
    if (setShowPreview) {
      setShowPreview(true);
    }
  };
  const { errors, isSubmitting } = formState;

  const values = watch();

  console.log("allValues: ", values);

  //api call gets experience from backend.
  const experienceArr = [""];
  return (
    <section
      className={`flex flex-col gap-[27px] w-full ${isMobile ? "mb-10" : ""}`}
    >
      {isMobile ? (
        <div className="flex justify-between items-center text-xs font-semibold h-[29px]">
          <p className="flex items-center gap-2  text-jkitt-dark-500 cursor-pointer">
            <FaPen />
            Editing
          </p>
          <span
            className="text-jkitt-purple-500 cursor-pointer"
            onClick={handlePreview}
          >
            Preview
          </span>
        </div>
      ) : (
        <ResumeTailorIndicator />
      )}
      <section className="flex flex-col gap-10">
        <FieldsWrapper
          field={"Important Fields"}
          expand={expandField === "importantFields"}
          accordions={
            <section className="flex-col gap-3 flex w-full">
              <Accordion
                icon={<Info />}
                label={"Personal Info"}
                children={<PersonalInfo />}
              />
              <Accordion
                icon={<BriefCase />}
                label={"Working Experience"}
                children={
                  <WorkingExperience
                    register={register}
                    handleSubmit={handleSubmit}
                    setValue={setValue}
                  />
                }
              />
              <Accordion
                icon={<Ruler />}
                label={"Skills"}
                children={<Skills experienceArr={experienceArr} />}
              />
              <Accordion
                icon={<BriefCase />}
                label={"Professional Summary"}
                children={<ProfessionalSummary experienceArr={experienceArr} />}
              />
              <Accordion
                icon={<GraduateCapIcon />}
                label={"Educational Summary"}
                children={
                  <EducationSummary
                    register={register}
                    handleSubmit={handleSubmit}
                    setValue={setValue}
                  />
                }
              />
              <Accordion
                icon={<Telephone />}
                label={"Contact Info"}
                children={<ContactInfo register={register} />}
              />
            </section>
          }
          onClick={() => setExpandField("importantFields")}
        />
        <FieldsWrapper
          field={"Optional Fields"}
          expand={expandField === "optionalFields"}
          accordions={
            <section className="flex-col gap-3 flex w-full">
              <Accordion
                icon={<Microscope />}
                label={"Project"}
                children={
                  <Project
                    register={register}
                    handleSubmit={handleSubmit}
                    setValue={setValue}
                  />
                }
              />
              <Accordion
                icon={<GraduateCapIcon />}
                label={"Courses"}
                children={
                  <Courses
                    register={register}
                    setValue={setValue}
                    handleSubmit={handleSubmit}
                  />
                }
              />
              <Accordion
                icon={<SecurityUser />}
                label={"Reference"}
                children={<Reference register={register} />}
              />
            </section>
          }
          onClick={() => setExpandField("optionalFields")}
        />
      </section>
    </section>
  );
};

export default FormSectionWrapper;
