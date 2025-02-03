import ModernContainer from "./ModernContainer";

const ModernDefault = () => {
  const config = {
    heading: "text-[#11092d]",
    darkHeading: "",
    headlineText: "text-white",
    headlineBg: "bg-[#232020]",
    outerFill: "#242121",
    innerFill: "white",
    paragraphText: "text-[#605a72]",
    textHex: "#605a72",
    lightText: "text-[#928e9e]",
    circleBg: "bg-black",
    boldText: "text-[#413a57]",
    background: "bg-white",
  };

  console.log(config.background);
  return <ModernContainer config={config} />;
};

export default ModernDefault;
