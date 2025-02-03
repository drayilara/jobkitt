import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ScalableTemplateContainer from "../ScalableTemplateContainer";
import {
  DraggableSections,
  useDraggableSections,
} from "@/app/lib/resume-dnd-logic";

const ClassicContainer = ({ background = "bg-[#ffffff]", config }) => {
  // Default sections array
  const sectionsArray = [
    { id: "education", Component: () => <Education config={config} /> },
    { id: "experience", Component: () => <Experience config={config} /> },
    { id: "skills", Component: () => <Skills config={config} /> },
    { id: "projects", Component: () => <Projects config={config} /> },
    { id: "courses", Component: () => <Courses config={config} /> },
    { id: "references", Component: () => <References config={config} /> },
  ];
  const { sections, handleDragEnd } = useDraggableSections(sectionsArray);

  return (
    <ScalableTemplateContainer>
      <div
        className={`resume-content flex flex-col min-w-[736px] w-full h-full min-h-screen p-12 ${background} rounded-[6px] `}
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

export default ClassicContainer;
