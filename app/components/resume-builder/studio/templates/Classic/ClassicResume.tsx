import HeroSection from "@/app/components/resume-builder/studio/templates/Classic/Hero";
import ProfessionalSummary from "@/app/components/resume-builder/studio/templates/Classic/Summary";
import Education from "@/app/components/resume-builder/studio/templates/Classic/Education";
import Experience from "@/app/components/resume-builder/studio/templates/Classic/Experience";
import Reference from "@/app/components/resume-builder/studio/templates/Classic/Reference";
import Projects from "@/app/components/resume-builder/studio/templates/Classic/Projects";
import Skills from "@/app/components/resume-builder/studio/templates/Classic/Skills";
import Courses from "@/app/components/resume-builder/studio/templates/Classic/Courses";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const ClassicResume = () => {
  const { toolbarProps } = useResumeBuilder();
  const fontClass =
    {
      Roboto: "font-Roboto",
      Montserrat: "font-Montserrat",
      Playfair: "font-Playfair",
      Lora: "font-Lora",
      Parisienne: "font-Parisienne",
    }[toolbarProps.font] || "font-Roboto";

  const lineHeightClass =
    {
      "1.4": "leading-[1.4]",
      "1.5": "leading-[1.5]",
      "1.6": "leading-[1.6]",
    }[toolbarProps.lineHeight] || "leading-[1.5]";
  return (
    <div
      className={`gap-y-[10px] justify-center w-[736px] min-h-screen p-[50px]  bg-jkitt-neutral-50 rounded-[6px] mt-[50px] overlow-scroll ${fontClass} ${lineHeightClass}`}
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
  );
};

export default ClassicResume;
