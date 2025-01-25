import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Project from "./Project";
import References from "./References";
import Skills from "./Skills";
import ProfessionalSummary from "./Summary";
import ScalableTemplateContainer from "../ScalableTemplateContainer";

const ModernContainer = ({
  config,
  rectBg = "bg-[#171619]",
  background = "bg-white",
}) => {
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

export default ModernContainer;
