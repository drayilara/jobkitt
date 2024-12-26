import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ScalableTemplateContainer from "../ScalableTemplateContainer";

const ClassicContainer = ({ background = "bg-jkitt-neutral-50", config }) => {
  return (
    <ScalableTemplateContainer>
      <div
        className={`gap-y-[24px] flex flex-col w-[736px] md:min-h-screen  min-h-[350px]  p-12 ${background}  rounded-[6px]  overlow-scroll`}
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
    </ScalableTemplateContainer>
  );
};

export default ClassicContainer;
