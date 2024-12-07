"use client";

import React, { createContext, useContext, useState } from "react";
import { useForm } from "react-hook-form";


// Create the ResumeBuilderContext
const ResumeBuilderContext = createContext(null);

export const ResumeBuilderProvider = ({ children }) => {
  const [selectedTags, setSelectedTags] = useState([]);
  const [jobDescription, setJobDescription] = useState("");
  const [inTailorMode, setInTailorMode] = useState(false)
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
          location: "",
          startDate: "",
          endDate: "",
          companyName: "", /* I added this missing field */
          achievements: {
            text: "",
            html: "",
          }, /* this actually needs to become an array of object */
        },
      ], 
      education: [
        {
          institutionName: "",
          fieldOfStudy: "",
          graduationDate: "",
          degree: "",
          grade: "",
          achievements: {
            text: "",
            html: "",
          }, /* this actually needs to become an array of object */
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
          projectStartDate: "",
          projectEndDate: "",
          url: "",
          projectDescription: {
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
          refName: "",
          relationship: "",
          company: "",
          email: "",
          phone: "",
        },
      ],
    },
    mode: "onChange",
  });

  const value = {
    form,
    selectedTags,
    setSelectedTags,
    jobDescription, 
    setJobDescription, 
    inTailorMode, 
    setInTailorMode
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
