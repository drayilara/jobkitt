import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ClassicContainer = ({ background = "bg-jkitt-neutral-50", config }) => {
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
      className={`gap-y-[24px] flex flex-col w-[736px] min-h-screen p-12 ${background}  rounded-[6px] mt-[50px] overlow-scroll ${fontClass} ${lineHeightClass}`}
    >
      <Hero config={config} />
      <ProfessionalSummary config={config} />
      <Education config={config} />
      <Experience config={config} />
      <Skills config={config} />
      <Courses config={config} />
      <Projects config={config} />
      <References config={config} />
    </div>
  );
};

export default ClassicContainer;
