"use client";

import React, { createContext, useContext, useState } from "react";
import { useForm } from "react-hook-form";

// Create the ResumeBuilderContext
const ResumeBuilderContext = createContext(null);

export const ResumeBuilderProvider = ({ children }) => {
  const [skills, setSkills] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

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
          achievements: {
            text: "",
            html: "",
          },
        },
      ], // Array of objects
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
          },
        },
      ], // Array of objects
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
      ], // Array of objects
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
      ], // Array of objects
      references: [
        {
          refName: "",
          relationship: "",
          company: "",
          email: "",
          phone: "",
        },
      ], // Array of objects
    },
    mode: "onChange", // Track changes in real-time
  });

  const value = {
    form,
    skills,
    setSkills,
    selectedTags,
    setSelectedTags,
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
