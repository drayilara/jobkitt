import ClassicContainer from "./ClassicContainer";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ClassicVariantFour = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-400",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#DFDF82]",
    wavy: false,
    squareBg: "bg-[#DFDF82]",
  };
  return (
    <ClassicContainer background="bg-[#feffef]">
      <Hero config={config} />
      <ProfessionalSummary config={config} />
      <Education config={config} />
      <Experience config={config} />
      <Skills config={config} />
      <Courses config={config} />
      <Projects config={config} />
      <References config={config} />
    </ClassicContainer>
  );
};

export default ClassicVariantFour;
