"use client";

import React, { createContext, useContext, useState } from "react";
import { useForm } from "react-hook-form";


// Create the ResumeBuilderContext
const ResumeBuilderContext = createContext(null);

export const ResumeBuilderProvider = ({ children }) => {
  const [jobDescription, setJobDescription] = useState("");
  const [inTailorMode, setInTailorMode] = useState(false)
  const form = useForm({
    defaultValues: {
      personalInfo: {
        firstName: "",
        lastName: "",
        jobTitle: "",
      },
      experience: [], // Array of objects
      education: [], // Array of objects
      skills: {
        ai: [],
        manual: [],
      },
      projects: [], // Array of objects
      contactInformation: {
        email: "",
        phone: "",
        website: "",
        otherLinks: [],
        address: {
          country: "",
          city: "",
          state: "",
        },
      },
      courses: [], // Array of objects
      references: [], // Array of objects
    },
    mode: "onChange", // Track changes in real-time
  });

  const value = {
    form,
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
