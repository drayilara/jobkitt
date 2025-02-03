import HeroSection from "@/app/components/resume-builder/studio/templates/Classic/Hero";
import ProfessionalSummary from "@/app/components/resume-builder/studio/templates/Classic/Summary";
import Education from "@/app/components/resume-builder/studio/templates/Classic/Education";
import Experience from "@/app/components/resume-builder/studio/templates/Classic/Experience";
import Reference from "@/app/components/resume-builder/studio/templates/Classic/Reference";
import Projects from "@/app/components/resume-builder/studio/templates/Classic/Projects";
import Skills from "@/app/components/resume-builder/studio/templates/Classic/Skills";
import Courses from "@/app/components/resume-builder/studio/templates/Classic/Courses";
import ScalableTemplateContainer from "../ScalableTemplateContainer";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { renderHeading, renderSection } from "../ModularFunc";

const ClassicResume = () => {
  const {
    form: { getValues },
  } = useResumeBuilder();
  const formData = getValues();
  return (
    <ScalableTemplateContainer>
      <div
        className={`gap-y-[10px] justify-center min-w-[736px] w-full h-full  min-h-screen p-[50px]  bg-white rounded-[6px]  overlow-scroll `}
      >
        <HeroSection />
        <ProfessionalSummary />
        {renderSection(
          formData,
          <div className="grid grid-cols-3 gap-[32px]">
            <div className="col-span-1 space-y-[24px] pr-3 border-r border-[#e7e6ea]">
              <Education />
              <Reference />
              <Skills />
            </div>
            <div className="col-span-2 space-y-[24px]">
              <Experience />
              <Courses />
              <Projects />
            </div>
          </div>
        )}
      </div>
    </ScalableTemplateContainer>
  );
};

export default ClassicResume;
