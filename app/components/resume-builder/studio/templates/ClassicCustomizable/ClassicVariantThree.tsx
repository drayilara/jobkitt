import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ClassicVariantThree = () => {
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
      className={`gap-y-[24px] flex flex-col w-[736px] min-h-screen p-12  bg-[#f6f8f9] rounded-[6px] mt-[50px] overlow-scroll ${fontClass} ${lineHeightClass}`}
    >
      <Hero
        headlineText="text-jkitt-dark-400"
        paragraphText="text-jkitt-dark-300"
        border="border-[#605a72]"
      />
      <ProfessionalSummary
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
      <Education
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
      <Experience
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
      <Skills
        headlineBorderBottom="border-jkitt-dark-100"
        squareBg="bg-jkitt-dark-100"
      />
      <Courses
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
      <Projects
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
      <References
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-jkitt-dark-100"
      />
    </div>
  );
};

export default ClassicVariantThree;
