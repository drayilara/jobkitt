import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Projects from "./Projects";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ScalableTemplateContainer from "../ScalableTemplateContainer";

const ClassicContainer = ({ background = "bg-[#ffffff]", config }) => {
  return (
    <ScalableTemplateContainer>
      <div
        className={`gap-y-[24px] flex flex-col min-w-[736px] w-full h-full min-h-screen  p-12 ${background}  rounded-[6px]  overlow-scroll`}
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
