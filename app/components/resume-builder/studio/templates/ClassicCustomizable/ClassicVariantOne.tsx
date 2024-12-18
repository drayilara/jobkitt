import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ClassicContainer from "./ClassicContainer";

const ClassicVariantOne = () => {
  return (
    <ClassicContainer>
      <Hero />
      <ProfessionalSummary />
      <Education />
      <Experience />
      <Skills />
      <Courses />
      <Projects />
      <References />
    </ClassicContainer>
  );
};

export default ClassicVariantOne;
