import { useState } from "react";
import { DragDropContext, Droppable, Draggable } from "react-beautiful-dnd";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Project from "./Project";
import References from "./Reference";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ScalableTemplateContainer from "../ScalableTemplateContainer";
import {
  DraggableSections,
  useDraggableSections,
} from "@/app/lib/resume-dnd-logic";

const ModernContainer = ({
  config,
  rectBg = "bg-[#171619]",
  background = "bg-white",
}) => {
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
        <div className={`w-[120px] h-4 ${rectBg} absolute top-0 left-0`} />
        <div className={`w-[120px] h-4 ${rectBg} absolute bottom-0 right-0`} />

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
