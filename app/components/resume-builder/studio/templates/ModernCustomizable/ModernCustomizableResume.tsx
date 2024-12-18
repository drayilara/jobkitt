import Education from "./Education";
import Experience from "./Experience";
import Hero from "./Hero";
import ModernContainer from "./ModernContainer";
import ProfessionalSummary from "./Summary";

const ModernCustomizableResume = () => {
  const config = {
    heading: "text-jkitt-dark-500",
    headlineText: "text-white",
    outerFill: "#242121",
    innerFill: "white",
    paragraphText: "text-jkitt-dark-300",
  };
  return (
    <ModernContainer>
      <Hero config={config} />
      <ProfessionalSummary config={config} />
      <Education config={config} />
      <Experience config={config} />
    </ModernContainer>
  );
};

export default ModernCustomizableResume;
