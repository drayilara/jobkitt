import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Project from "./Project";
import References from "./Reference";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ModernContainer = ({
  config,
  rectBg = "bg-[#171619]",
  background = "bg-white",
}) => {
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
      className={`gap-y-[32px] flex flex-col w-[736px] min-h-screen p-12  bg-jkitt-neutral-50 rounded-[6px] mt-[50px] overlow-scroll relative ${fontClass} ${lineHeightClass} ${background}`}
    >
      <div
        className={`w-[120px] h-4 ${rectBg} absolute top-0 left-0 rounded-tl-[6px]`}
      />
      <div
        className={`w-[120px] h-4 ${rectBg} absolute bottom-0 right-0 rounded-br-[6px]`}
      />
      <Hero config={config} />
      <ProfessionalSummary config={config} />
      <Education config={config} />
      <Experience config={config} />
      <Skills config={config} />
      <Courses config={config} />
      <Project config={config} />
      <References config={config} />
    </div>
  );
};

export default ModernContainer;
