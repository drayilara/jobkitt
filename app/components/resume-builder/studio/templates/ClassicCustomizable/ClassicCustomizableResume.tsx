import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";

const ClassicCustomizableResume = () => {
  return (
    <div className="gap-y-[24px] flex flex-col w-[736px] p-12  bg-jkitt-neutral-50 rounded-[6px] mt-[50px] overlow-scroll">
      <Hero />
      <ProfessionalSummary />
      <Education />
      <Experience />
      <Skills />
      <Courses />
      <Projects />
      <References />
    </div>
  );
};

export default ClassicCustomizableResume;
