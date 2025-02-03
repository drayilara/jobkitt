import ModernContainer from "./ModernContainer";

const ModernPurple = () => {
  const config = {
    heading: "text-white",
    darkHeading: "",
    headlineText: "text-[#6b41f6]",
    headlineBg: "bg-white",
    outerFill: "white",
    innerFill: "#754bff",
    paragraphText: "text-white",
    textHex: "#ffffff",
    lightText: "text-white",
    circleBg: "bg-white",
    boldText: "text-white",
    background: "bg-[#744bff]",
  };
  return (
    <ModernContainer
      config={config}
      background="bg-[#744bff]"
      rectBg="bg-white"
    />
  );
};

export default ModernPurple;
