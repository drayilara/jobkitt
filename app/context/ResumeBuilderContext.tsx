"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import debounce from "lodash/debounce";
import { useForm } from "react-hook-form";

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
  const [resumeSaveState, setResumeSaveState] = useState("saved");
  const [resume, setResume] = useState(null);
  const form = useForm({
    defaultValues: {
      personalInfo: {
        firstName: "",
        lastName: "",
        jobTitle: "",
      },
      experience: [
        {
          jobTitle: "",
          companyName: "",
          location: "",
          startDate: "",
          endDate: "",
          achievements: [
            {
              text: "",
              html: "",
            },
          ],
        },
      ],
      education: [
        {
          institutionName: "",
          fieldOfStudy: "",
          startDate: "",
          graduationDate: "",
          degree: "",
          grade: "",
          achievements: [
            {
              text: "",
              html: "",
            },
          ],
        },
      ],
      professional: {
        text: "",
        html: "",
      },
      skills: {
        ai: [],
        manual: [],
      },
      projects: [
        {
          projectTitle: "",
          toolsUsed: "",
          startDate: "",
          endDate: "",
          url: "",
          description: {
            text: "",
            html: "",
          },
        },
      ],
      contactInformation: {
        email: "",
        phone: "",
        linkedIn: "",
        website: "",
        otherLinks: [],
        address: {
          country: "",
          city: "",
          state: "",
        },
      },
      courses: [
        {
          courseName: "",
          instituition: "",
          certificateURL: "",
          completionDate: "",
        },
      ],
      references: [
        {
          name: "",
          title: "",
          company: "",
          email: "",
          phone: "",
        },
      ],
    },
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
    setAllResumes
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
