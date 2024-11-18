import React, { createContext, useState, useContext } from "react";

const ResumeContext = createContext(null);

const defaultAccent = "#3498db";
const accentOptions = ["#3498db", "#e74c3c", "#2ecc71", "#9b59b6"];
const fontFamilies = ["Arial", "Times New Roman", "Roboto", "Montserrat"];
const lineHeights = [1, 1.2, 1.5];
const fontSizes = [
  {
    heading: 16,
    subheading: 14,
    body: 12,
    name: "medium",
  },
  {
    heading: 18,
    subheading: 16,
    body: 14,
    name: "large",
  },
  {
    heading: 14,
    subheading: 12,
    body: 10,
    name: "small",
  },
];

export const ResumeProvider = ({ children }) => {
  const [personalInformation, setPersonalInformation] = useState({
    first_name: "",
    last_name: "",
    job_title: null,
  });

  const [contactInformation, setContactInformation] = useState({
    email: null,
    phone: null,
    address: {
      city: null,
      state: null,
      country: null,
    },
    linkedin: null,
    website: null,
    other_links: [],
  });

  const [workExperience, setWorkExperience] = useState([
    {
      job_title: null,
      company_name: null,
      location: null,
      start_date: null,
      end_date: null,
      achievements: [{ text: "", html: "" }],
    },
  ]);

  const [education, setEducation] = useState([
    {
      institution_name: null,
      degree: null,
      field_of_study: null,
      end_date: null,
      grade: null,
      achievements: [{ text: "", html: "" }],
    },
  ]);

  const [projects, setProjects] = useState([
    {
      name: null,
      description: { text: "", html: "" },
      start_date: null,
      end_date: null,
      url: null,
      technologies_used: [],
    },
  ]);

  const [courses, setCourses] = useState([
    {
      name: null,
      institution: null,
      completion_date: null,
      certificate_url: null,
    },
  ]);

  const [references, setReferences] = useState([
    {
      name: null,
      relationship: null,
      company: null,
      email: null,
      phone: null,
    },
  ]);

  const [accent, setAccent] = useState(defaultAccent);

  const [fontProperties, setFontProperties] = useState({
    fontFamily: fontFamilies[0],
    lineHeight: lineHeights[1],
    fontSize: fontSizes[0],
  });

  const [zoom, setZoom] = useState(100);

  const updateAccent = (newAccent) => {
    if (accentOptions.includes(newAccent)) {
      setAccent(newAccent);
    }
  };

  const updateFontFamily = (newFontFamily) => {
    if (fontFamilies.includes(newFontFamily)) {
      setFontProperties((prev) => ({ ...prev, fontFamily: newFontFamily }));
    }
  };

  const updateLineHeight = (newLineHeight) => {
    if (lineHeights.includes(newLineHeight)) {
      setFontProperties((prev) => ({ ...prev, lineHeight: newLineHeight }));
    }
  };

  const updateFontSize = (name) => {
    const selectedFontSize = fontSizes.find(
      (fontSize) => fontSize.name === name
    );
    if (selectedFontSize) {
      setFontProperties((prev) => ({ ...prev, fontSize: selectedFontSize }));
    }
  };

  const updateZoom = (newZoom) => {
    setZoom(newZoom);
  };

  const updatePersonalInformation = (updatedInfo) => {
    setPersonalInformation((prev) => ({ ...prev, ...updatedInfo }));
  };

  const updateContactInformation = (updatedInfo) => {
    setContactInformation((prev) => ({ ...prev, ...updatedInfo }));
  };

  const updateWorkExperience = (index, updatedInfo) => {
    setWorkExperience((prev) => {
      const updatedWork = [...prev];
      updatedWork[index] = { ...updatedWork[index], ...updatedInfo };
      return updatedWork;
    });
  };

  const updateEducation = (index, updatedInfo) => {
    setEducation((prev) => {
      const updatedEducation = [...prev];
      updatedEducation[index] = { ...updatedEducation[index], ...updatedInfo };
      return updatedEducation;
    });
  };

  const updateProjects = (index, updatedInfo) => {
    setProjects((prev) => {
      const updatedProjects = [...prev];
      updatedProjects[index] = { ...updatedProjects[index], ...updatedInfo };
      return updatedProjects;
    });
  };

  const updateCourses = (index, updatedInfo) => {
    setCourses((prev) => {
      const updatedCourses = [...prev];
      updatedCourses[index] = { ...updatedCourses[index], ...updatedInfo };
      return updatedCourses;
    });
  };

  const updateReferences = (index, updatedInfo) => {
    setReferences((prev) => {
      const updatedReferences = [...prev];
      updatedReferences[index] = {
        ...updatedReferences[index],
        ...updatedInfo,
      };
      return updatedReferences;
    });
  };

  const contextValue = {
    personalInformation,
    setPersonalInformation,
    updatePersonalInformation,
    contactInformation,
    setContactInformation,
    updateContactInformation,
    workExperience,
    setWorkExperience,
    updateWorkExperience,
    education,
    setEducation,
    updateEducation,
    projects,
    setProjects,
    updateProjects,
    courses,
    setCourses,
    updateCourses,
    references,
    setReferences,
    updateReferences,
    accent,
    setAccent,
    updateAccent,
    accentOptions,
    fontProperties,
    setFontProperties,
    updateFontFamily,
    updateLineHeight,
    updateFontSize,
    fontFamilies,
    lineHeights,
    zoom,
    setZoom,
    updateZoom,
  };

  return (
    <ResumeContext.Provider value={contextValue}>
      {children}
    </ResumeContext.Provider>
  );
};

export const useResumeContext = () => useContext(ResumeContext);
