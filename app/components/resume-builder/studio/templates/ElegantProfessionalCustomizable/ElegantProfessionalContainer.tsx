import ScalableTemplateContainer from "../ScalableTemplateContainer";
import Hero from "./Hero";
import Experience from "./Experience";
import Education from "./Education";
import Courses from "./Courses";
import References from "./References";
import Project from "./Projects";
import ProfessionalSummary from "./Summary";
import Skills from "./Skills";

const ElegantProfessionalContainer = ({ config, background = "bg-white" }) => {
  return (
    <ScalableTemplateContainer>
      <div
        className={`resume-content gap-y-[32px]  flex flex-col min-w-[736px] w-full h-full min-h-screen   p-12   relative  ${background}`}
      >
        <Hero config={config} />
        <ProfessionalSummary config={config} />
        <Education config={config} />
        <Experience config={config} />
        <Skills config={config} />
        <Project config={config} />
        <Courses config={config} />
        <References config={config} />
      </div>
    </ScalableTemplateContainer>
  );
};

export default ElegantProfessionalContainer;
