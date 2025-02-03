import ModernContainer from "./ModernContainer";

const ModernBlack = () => {
  const config = {
    heading: "text-white",
    headlineText: "text-[#413a57]",
    darkHeading: "",
    headlineBg: "bg-white",
    outerFill: "white",
    innerFill: "#413A57",
    paragraphText: "text-white",
    textHex: "#ffffff",
    lightText: "text-white",
    circleBg: "bg-white",
    boldText: "text-white",
    background: "bg-[#2a2a2a]",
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
