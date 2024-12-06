"use client"
import { useState } from "react";
import PreStudioModalLayout from "@/app/components/resume-builder/dashboard/PreStudioModalLayout";
import {ResumeBuilderProvider, useResumeBuilder} from "@/app/context/ResumeBuilderContext";

const resumes = [
  { resumePreview: "/assets/icons/ResumeSample.svg", resumeTitle: "Untitled" },
];

const ResumeDashboard = () => {

  /* this states relate to the resume creation flow */
  const [isOpen, setIsOpen] = useState(resumes.length === 0);
  const [activeModal, setActiveModal] = useState("resumeOption");
  const [activeMode, setActiveMode] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [creatingResume, setCreatingResume] = useState(false);

  /* this utilities relate to the resume creation flow */
  const handleCancel = () => {
    setIsOpen(false);
    setActiveModal("resumeOption")
    setActiveMode(null);
  };

  const changeModal = () => {
    if (activeMode === "build") {
      setActiveModal("tailorResume")
    } else if (activeMode === "upload") {
      setActiveModal("uploadResume");
    }
  };


  const resumeCreationConfig = {
    isOpen,
    setIsOpen,
    activeModal,
    setActiveModal,
    activeMode,
    setActiveMode,
    handleCancel,
    changeModal,
    creatingResume, 
    setCreatingResume
  };


  return (
    <main>
      <ResumeBuilderProvider>
      <PreStudioModalLayout config={resumeCreationConfig}/>
      </ResumeBuilderProvider>
    </main>
  );
};

export default ResumeDashboard;
