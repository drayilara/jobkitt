import ModernContainer from "./ModernContainer";

const ModernPrimary = () => {
  const config = {
    heading: "text-[#6B41F6]",
    darkHeading: "text-[#413a57]",
    headlineText: "text-[#f0ecfe]",
    headlineBg: "bg-[#6B41F6]",
    outerFill: "#6B41F6",
    innerFill: "#F0ECFE",
    paragraphText: "text-[#413a57]",
    textHex: "#413a57",
    lightText: "text-[#413a57]",
    circleBg: "bg-[#6B41F6]",
    boldText: "text-[#413a57]",
    background: "bg-white",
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
