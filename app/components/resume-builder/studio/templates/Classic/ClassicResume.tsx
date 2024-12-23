import HeroSection from "@/app/components/resume-builder/studio/templates/Classic/Hero";
import ProfessionalSummary from "@/app/components/resume-builder/studio/templates/Classic/Summary";
import Education from "@/app/components/resume-builder/studio/templates/Classic/Education";
import Experience from "@/app/components/resume-builder/studio/templates/Classic/Experience";
import Reference from "@/app/components/resume-builder/studio/templates/Classic/Reference";
import Projects from "@/app/components/resume-builder/studio/templates/Classic/Projects";
import Skills from "@/app/components/resume-builder/studio/templates/Classic/Skills";
import Courses from "@/app/components/resume-builder/studio/templates/Classic/Courses";
import ScalableTemplateContainer from "../ScalableTemplateContainer";

const ClassicResume = () => {
  return (
    <ScalableTemplateContainer>
      <div
        className={`gap-y-[10px] justify-center w-[736px] md:min-h-screen  min-h-[350px] p-[50px]  bg-jkitt-neutral-50 rounded-[6px]  overlow-scroll `}
      >
        <HeroSection />
        <ProfessionalSummary />
        <div className="grid grid-cols-3 gap-[32px]">
          <div className="col-span-1 space-y-[24px]">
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
      </div>
    </ScalableTemplateContainer>
  );
};

export default ClassicResume;
