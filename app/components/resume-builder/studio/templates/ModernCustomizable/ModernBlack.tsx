import ModernContainer from "./ModernContainer";

const ModernBlack = () => {
  const config = {
    heading: "text-white",
    headlineText: "text-jkitt-dark-400",
    darkHeading: "",
    headlineBg: "bg-white",
    outerFill: "white",
    innerFill: "#413A57",
    paragraphText: "text-white",
    lightText: "text-white",
    circleBg: "bg-white",
    boldText: "text-white",
  };
  return (
    <ModernContainer
      config={config}
      background="bg-[#2a2a2a]"
      rectBg="bg-white"
    />
  );
};

export default ModernBlack;
