import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ClassicVariantTwo = () => {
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
      className={`gap-y-[24px] flex flex-col w-[736px] min-h-screen p-12  bg-jkitt-purple-50 rounded-[6px] mt-[50px] overlow-scroll ${fontClass} ${lineHeightClass}`}
    >
      <Hero
        headlineText="text-jkitt-dark-400"
        paragraphText="text-jkitt-dark-300"
        border="border-[#605a72]"
      />
      <ProfessionalSummary
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
      <Education
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
      <Experience
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
      <Skills
        headlineBorderBottom="border-[#9c80f9]"
        squareBg="bg-jkitt-purple-100"
      />
      <Courses
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
      <Projects
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
      <References
        paragraphText="text-jkitt-dark-300"
        headlineBorderBottom="border-[#9c80f9]"
      />
    </div>
  );
};

export default ClassicVariantTwo;
