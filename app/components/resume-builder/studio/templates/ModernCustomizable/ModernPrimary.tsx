import ModernContainer from "./ModernContainer";

const ModernPrimary = () => {
  const config = {
    heading: "text-[#6B41F6]",
    darkHeading: "text-jkitt-dark-400",
    headlineText: "text-jkitt-purple-50",
    headlineBg: "bg-[#6B41F6]",
    outerFill: "#6B41F6",
    innerFill: "#F0ECFE",
    paragraphText: "text-jkitt-dark-400",
    lightText: "text-jkitt-dark-400",
    circleBg: "bg-[#6B41F6]",
    boldText: "text-jkitt-dark-400",
  };
  return (
    <ModernContainer
      config={config}
      background="bg-white"
      rectBg="bg-[#6B41F6]"
    />
  );
};

export default ModernPrimary;
