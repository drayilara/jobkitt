"use client";
import { useState, useEffect } from "react";
import PreStudioModalLayout from "@/app/components/resume-builder/dashboard/PreStudioModalLayout";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import extractTextFromPDF from "@/app/lib/pdf-to-text-parser";
import readTextFile from "@/app/lib/read-txt-file";
import docxToTextRequest from "@/app/lib/docx-to-text-request";
import parseResumeRequest from "@/app/lib/parse-resume-request";
import mapParsedResumeToForm from "@/app/lib/map-parsed-resume";
import { createResume, trackResumeCreation } from "@/app/lib/db";
import { useRouter, useSearchParams } from "next/navigation";
import useUser from "@/app/hooks/useUser";
import generateAndDownloadPdf from "@/app/lib/generateAndDownloadPdf"
import useHandleStripeRedirect from "@/app/hooks/useHandleStripeRedirect"
import useFetchResumes from "@/app/hooks/useFetchResumes";
import {defaultFormValues} from "@/app/lib/defaultFormValues"
import toast from 'react-hot-toast';
import { sortByDate } from "@/app/lib/dateSorter";

const ResumeDashboard = () => {
  const router = useRouter();
  const { user, error } = useUser();
  const {resumes,  loading: loadingResumes} = useFetchResumes();
  const [isOpen, setIsOpen] = useState(false);
  const [activeModal, setActiveModal] = useState("resumeOption");
  const [activeMode, setActiveMode] = useState(null);
  const [creatingResume, setCreatingResume] = useState(false);

  const [parsingResume, setParsingResume] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [autoImproveResume, setAutoImproveResume] = useState(true);
  const searchParams = useSearchParams();
  const chatId = searchParams.get('chatId');
  const { form, jobDescription, setJobDescription, setAllResumes, allResumes,setToolbarProps,setTemplate , isSortedTracker,setIsSortedTracker} =
    useResumeBuilder();
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [isTaggerVisible, setIsTaggerVisible] = useState(chatId ? true : false);
  const handleCancelTagger = () => {
    setIsConfirmationOpen(true);
  };
  const { getValues, setValue } = form;

  const handleConfirmCancelResearchContext = () => {
    // Logic to remove chatId from URL
    const url = new URL(window.location.href);
    url.searchParams.delete('chatId');
    window.history.replaceState({}, '', url.toString());

    setIsTaggerVisible(false);
    setIsConfirmationOpen(false);
    toast.success("Research context removed successfully.");
  };

   const handleCancelConfirmation = () => {
    setIsConfirmationOpen(false);
  };


  useHandleStripeRedirect();

   useEffect(() => {
    if(!loadingResumes) {
      const defaultTemplateId = 1;
      const defaultToolbarProps =  {
        font: "Roboto",
        lineHeight: "1.5",
        fontSize: 14,
        variant: "Classic Original",
      };
      if(chatId) {
        setIsOpen(true)
      }else {
        setIsOpen(resumes.length === 0);
      }
      setAllResumes(resumes)
      form.reset(defaultFormValues)
      setToolbarProps(defaultToolbarProps);
      setTemplate(defaultTemplateId);
    }
  }, [resumes]);


  /* this utilities relate to modal state mgt flow */
  const handleCancel = () => {
    setIsOpen(false);
    setActiveModal("resumeOption");
    setJobDescription("");
    setActiveMode(null);
    form.reset(defaultFormValues)
  };

  const changeModal = () => {
    if (activeMode === "build") {
      setActiveModal("tailorResume");
    } else if (activeMode === "upload") {
      setActiveModal("uploadResume");
    }
  };

  /* this utilities relate to file parsing flow */
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const validExtensions = [".pdf", ".docx", ".txt"];
      const fileName = file.name.toLowerCase();

      if (!validExtensions.some((ext) => fileName.endsWith(ext))) {
        toast("Invalid file type. Please upload a .docx, .pdf, or .txt file.");
        return;
      }

      setResumeFile(file);
    }
  };

  const clearFile = () => {
    setResumeFile(null);
  };

  const handleParseResume = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setParsingResume(true);

    try {
      if (!resumeFile) {
        return;
      }

      const fileName = resumeFile.name.toLowerCase();
      let resumeText;

      if (fileName.endsWith(".pdf")) {
        resumeText = await extractTextFromPDF(URL.createObjectURL(resumeFile));
      } else if (fileName.endsWith(".docx")) {
        resumeText = await docxToTextRequest(resumeFile);
      } else if (fileName.endsWith(".txt")) {
        resumeText = await readTextFile(resumeFile);
      } else {
        toast.error(
          "Unsupported file type. Please upload a .docx, .pdf, or .txt file."
        );
        return;
      }

      const parsedResume = await parseResumeRequest(
        resumeText,
        autoImproveResume
      );
      const mappedResume = mapParsedResumeToForm(parsedResume.data);
      form.reset(mappedResume);
      setActiveModal("tailorResume");
    } catch (error) {
      console.error("Error processing file:", error);
      toast.error("An error occured, please try again");
    } finally {
      setParsingResume(false);
    }
  };

  /* create resume in db */

  const handleSort = () => {
    console.log("Sorting resume data...");
    
    const currentData = getValues(); // Get all form data
    
    // Sorting only the relevant fields
    const sortedEducation = sortByDate(currentData.education || [], "graduationDate", "startDate");
    const sortedExperience = sortByDate(currentData.experience || [], "endDate", "startDate");
    const sortedCourses = sortByDate(currentData.courses || [], "completionDate", "");
    const sortedProjects = sortByDate(currentData.projects || [], "endDate", "startDate");
  
    const updatedData = {
      ...currentData,  
      education: sortedEducation,
      experience: sortedExperience,
      courses: sortedCourses,
      projects: sortedProjects,
    };
  
    form.reset(updatedData); // Reset form while keeping everything else intact
    
    return updatedData; // Return the updated data
  };
  
  
  const handleCreateResume = async (e) => {
    e.preventDefault();
  
    try {
      setCreatingResume(true);
  
      const sortedData = handleSort(); // Get the updated sorted data
  
      const resumeData = {
        jobDescription: jobDescription,
        tailorMode: !!jobDescription,
        method: activeMode === "build" ? "build" : "upload",
        title: "",
        userId: user?.uid,
        resumeData: sortedData, // Use the updated sorted data
      };
  
      console.log(resumeData.resumeData, "resumeData log");
  
      const resumeId = await createResume(resumeData);
      await trackResumeCreation(user?.uid);
  
      setCreatingResume(false);
      router.push(`/resume-builder/studio?resumeId=${resumeId}${chatId ? `&chatId=${chatId}` : ''}`);
    } catch (error) {
      console.log("Error creating resume: ", error);
      toast.error("There was an issue, please try again.");
      setCreatingResume(false);
    }
  };
  

   useEffect(() => {
    if (chatId) {
      setIsOpen(true);
      setActiveModal("resumeOption");
    }
  }, [searchParams]);

  const config = {
    isOpen,
    setIsOpen,
    activeModal,
    setActiveModal,
    activeMode,
    setActiveMode,
    handleCancel,
    changeModal,
    tailorResumeLoadingState: creatingResume,
    tailorResumeLoadingStateUpdater: setCreatingResume,
    handleFileChange,
    clearFile,
    handleParseResume,
    autoImproveResume,
    setAutoImproveResume,
    resumeFile,
    parsingResume,
    tailorResumeModalAction: handleCreateResume,
    resumes: allResumes,
    loadingResumes,
    handleCancelTagger,
    handleConfirmCancelResearchContext,
    handleCancelConfirmation,
    isTaggerVisible,
    isConfirmationOpen,
  };

  return (
  <>
    <PreStudioModalLayout config={config} />
  </>
);

};

export default ResumeDashboard;
