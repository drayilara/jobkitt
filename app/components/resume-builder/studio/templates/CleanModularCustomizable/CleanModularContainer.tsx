import { useEffect, useState } from "react";
import ScalableTemplateContainer from "../ScalableTemplateContainer";
import Hero from "./Hero";
import ProfessionalSummary from "./Summary";
import {
  useDraggableSections,
  DraggableSections,
} from "@/app/lib/resume-dnd-logic";
import Education from "./Education";
import Experience from "./Experience";
import Skills from "./Skills";
import Project from "./Project";
import References from "./References";
import Courses from "./Courses";

const ModernContainer = ({ config, background = "bg-white" }) => {
  // Default sections array
  const sectionsArray = [
    { id: "education", Component: () => <Education config={config} /> },
    { id: "experience", Component: () => <Experience config={config} /> },
    { id: "skills", Component: () => <Skills config={config} /> },
    { id: "projects", Component: () => <Project config={config} /> },
    { id: "courses", Component: () => <Courses config={config} /> },
    { id: "references", Component: () => <References config={config} /> },
  ];

  // Use the fetched order in draggable logic
  const { sections, handleDragEnd } = useDraggableSections(sectionsArray);

  return (
    <ScalableTemplateContainer>
      <div
        className={`resume-content flex flex-col min-w-[736px] w-full h-full min-h-screen p-12 relative ${background}`}
      >
        {/* Fixed Sections */}
        <Hero config={config} />
        <ProfessionalSummary config={config} />

        {/* Draggable Sections */}
        <DraggableSections sections={sections} handleDragEnd={handleDragEnd} />
      </div>
    </ScalableTemplateContainer>
  );
};

export default ModernContainer;
