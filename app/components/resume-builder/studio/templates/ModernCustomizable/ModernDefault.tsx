import ModernContainer from "./ModernContainer";

const ModernDefault = () => {
  const config = {
    heading: "text-jkitt-dark-500",
    darkHeading: "",
    headlineText: "text-white",
    headlineBg: "bg-[#232020]",
    outerFill: "#242121",
    innerFill: "white",
    paragraphText: "text-jkitt-dark-300",
    lightText: "text-[#928e9e]",
    circleBg: "bg-black",
    boldText: "text-jkitt-dark-400",
  };
  return <ModernContainer config={config} />;
};

export default ModernDefault;
