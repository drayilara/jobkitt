import Hero from "./Hero";
import ModernContainer from "./ModernContainer";

const ModernCustomizableResume = () => {
  const config = {
    heading: "text-jkitt-dark-500",
    headlineText: "text-white",
    outerFill: "#242121",
    innerFill: "white",
  };
  return (
    <ModernContainer>
      <Hero config={config} />
    </ModernContainer>
  );
};

export default ModernCustomizableResume;
