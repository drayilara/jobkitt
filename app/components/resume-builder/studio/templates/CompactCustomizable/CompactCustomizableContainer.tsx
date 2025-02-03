import { useState, useEffect, useRef } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import ScalableTemplateContainer from "../ScalableTemplateContainer";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Project from "./Project";
import References from "./Reference";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import {
  DraggableSections,
  useDraggableSections,
} from "@/app/lib/resume-dnd-logic";

const CompactCustomizableContainer = ({ config, background = "bg-white" }) => {
  // Default sections array
  const sectionsArray = [
    { id: "education", Component: () => <Education config={config} /> },
    { id: "experience", Component: () => <Experience config={config} /> },
    { id: "skills", Component: () => <Skills config={config} /> },
    { id: "projects", Component: () => <Project config={config} /> },
    { id: "courses", Component: () => <Courses config={config} /> },
    { id: "references", Component: () => <References config={config} /> },
  ];

  const { sections, handleDragEnd } = useDraggableSections(sectionsArray);

  return (
    <ScalableTemplateContainer>
      <div
        className={`resume-content  flex flex-col min-w-[736px] w-full h-full min-h-screen p-12 relative ${background}`}
      >
        {/* Fixed Sections (Not draggable) */}
        <Hero config={config} />
        <ProfessionalSummary config={config} />

        {/* Draggable Sections */}
        <DraggableSections sections={sections} handleDragEnd={handleDragEnd} />
      </div>
    </ScalableTemplateContainer>
  );
};

export default CompactCustomizableContainer;
