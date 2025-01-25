import ElegantProfessionalContainer from "./ElegantProfessionalContainer";

const ElegantBold = () => {
  const config = {
    headerBg: "bg-[#1E293B]", // Deep navy blue for the header
    headerText: "text-black", // Crisp white for header text
    textColor: "text-[#1E293B]", // Dark navy for text
    circleBg: "bg-[#F43F5E]", // Vibrant red-pink for accents
    dividerColor: "border-[#F43F5E]", // Same vibrant color for dividers
    border: "border-[#CBD5E1]", // Soft gray for borders
    background: "bg-[#F1F5F9]", // Light gray for the background
  };
  return (
    <ElegantProfessionalContainer
      config={config}
      background={config.background}
    />
  );
};

export default ElegantBold;
