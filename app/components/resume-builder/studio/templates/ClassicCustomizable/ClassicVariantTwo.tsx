import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ClassicContainer from "./ClassicContainer";

const ClassicVariantTwo = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-300",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#9c80f9]",
    wavy: false,
    squareBg: "bg-jkitt-purple-100",
  };
  return (
    <ClassicContainer background="bg-jkitt-purple-50">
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

export default ClassicVariantTwo;
