import ElegantProfessionalContainer from "./ElegantProfessionalContainer";

const ElegantMinimalist = () => {
  const config = {
    headerBg: "bg-[#F9FAFB]", // Subtle off-white for the header
    headerText: "text-[#374151]", // Muted gray for header text
    textColor: "text-[#4B5563]", // Neutral modern text color
    circleBg: "bg-[#9CA3AF]", // Subtle gray for accents
    dividerColor: "border-[#D1D5DB]", // Light gray for dividers
    border: "border-[#E5E7EB]", // Very light gray for borders
    background: "bg-[#FFFFFF]", // Crisp white for the background
  };
  return (
    <ElegantProfessionalContainer
      config={config}
      background={config.background}
    />
  );
};

export default ElegantMinimalist;
