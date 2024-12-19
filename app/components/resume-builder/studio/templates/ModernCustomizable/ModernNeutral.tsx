import ModernContainer from "./ModernContainer";

const ModernNeutral = () => {
  const config = {
    heading: "text-jkitt-dark-400",
    darkHeading: "",
    headlineText: "text-jkitt-purple-50",
    headlineBg: "bg-jkitt-dark-400",
    outerFill: "#413A57",
    innerFill: "#F0ECFE",
    paragraphText: "text-jkitt-dark-400",
    lightText: "text-jkitt-dark-400",
    circleBg: "bg-jkitt-dark-400",
    boldText: "text-jkitt-dark-400",
  };
  return (
    <ModernContainer
      config={config}
      background="bg-jkitt-neutral-200"
      rectBg="bg-jkitt-dark-400"
    />
  );
};

export default ModernNeutral;
