"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import debounce from "lodash/debounce";
import { useForm } from "react-hook-form";
import {defaultFormValues} from "@/app/lib/defaultFormValues"
// Create the ResumeBuilderContext
const ResumeBuilderContext = createContext(null);

export const ResumeBuilderProvider = ({ children }) => {
  const [selectedTags, setSelectedTags] = useState([]);
  const [experienceCards, setExperienceCards] = useState([]);
  const [courseCards, setCourseCards] = useState([]);
  const [summaryCards, setSummaryCards] = useState([]);
  const [referenceCards, setReferenceCards] = useState([]);
  const [projectCards, setProjectCards] = useState([]);
  const [jobDescription, setJobDescription] = useState(null);
  const [inTailorMode, setInTailorMode] = useState(false);
  const [template, setTemplate] = useState(undefined);
  const [toolbarProps, setToolbarProps] = useState(null);
  const [allResumes, setAllResumes] = useState([]);
  const [resumeName, setResumeName] = useState("");
  const [resumePageId,setResumePageid] = useState("");
  const [resumeSaveState, setResumeSaveState] = useState("saved");
  const [resume, setResume] = useState(null);
  const [storedResearch, setStoredResearch] = useState(null);
  const [generatedResearch, setGeneratedResearch] = useState(null);
  const form = useForm({
    defaultValues: defaultFormValues,
    mode: "onChange",
  });

  const debouncedHandleInputChange = useCallback(
    debounce((field, value) => {
      form.setValue(field, value, { shouldValidate: true });
    }, 300),
    [form]
  );

  const value = {
    form,
    selectedTags,
    setSelectedTags,
    experienceCards,
    setExperienceCards,
    courseCards,
    setCourseCards,
    summaryCards,
    setSummaryCards,
    referenceCards,
    setReferenceCards,
    projectCards,
    setProjectCards,
    toolbarProps,
    setToolbarProps,
    template,
    setTemplate,
    debouncedHandleInputChange,
    jobDescription,
    setJobDescription,
    inTailorMode,
    setInTailorMode,
    resumeName,
    setResumeName,
    resumeSaveState,
    setResumeSaveState,
    resume,
    setResume,
    allResumes,
    setAllResumes,
    resumePageId,
    setResumePageid,
    storedResearch,
    setStoredResearch,
    generatedResearch,
    setGeneratedResearch,
  };

  return (
    <ResumeBuilderContext.Provider value={value}>
      {children}
    </ResumeBuilderContext.Provider>
  );
};

export const useResumeBuilder = () => {
  const context = useContext(ResumeBuilderContext);
  if (!context) {
    throw new Error(
      "useResumeBuilder must be used within a ResumeBuilderProvider"
    );
  }
  return context;
};
