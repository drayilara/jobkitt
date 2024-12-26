import Courses from "./Courses";
import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import Project from "./Project";
import References from "./Reference";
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
        className={`resume-content gap-y-[32px] flex flex-col w-[736px] md:min-h-screen min-h-[350px] min-w-[736px] p-12 rounded-[6px]  relative  ${background}`}
      >
        <div
          className={`w-[120px] h-4 ${rectBg} absolute top-0 left-0 rounded-tl-[6px]`}
        />
        <div
          className={`w-[120px] h-4 ${rectBg} absolute bottom-0 right-0 rounded-br-[6px]`}
        />
        <Hero config={config} />
        <ProfessionalSummary config={config} />
        <Education config={config} />
        <Experience config={config} />
        <Skills config={config} />
        <Courses config={config} />
        <Project config={config} />
        <References config={config} />
      </div>
    </ScalableTemplateContainer>
  );
};

export default ModernContainer;
