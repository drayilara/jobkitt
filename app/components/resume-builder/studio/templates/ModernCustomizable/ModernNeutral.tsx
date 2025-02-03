import ModernContainer from "./ModernContainer";

const ModernNeutral = () => {
  const config = {
    heading: "text-[#413a57]",
    darkHeading: "",
    headlineText: "text-[#f0ecfe]",
    headlineBg: "bg-[#413a57]",
    outerFill: "#413A57",
    innerFill: "#F0ECFE",
    paragraphText: "text-[#413a57]",
    textHex: "#413a57",
    lightText: "text-[#413a57]",
    circleBg: "bg-[#413a57]",
    boldText: "text-[#413a57]",
    background: "bg-[#f9fafb]",
  };
  return (
    <ModernContainer
      config={config}
      background="bg-[#f9fafb]"
      rectBg="bg-[#413a57]"
    />
  );
};

export default ModernNeutral;
