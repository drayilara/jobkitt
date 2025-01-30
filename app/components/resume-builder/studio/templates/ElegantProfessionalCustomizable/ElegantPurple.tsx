import ElegantProfessionalContainer from "./ElegantProfessionalContainer";

const ElegantPurple = () => {
  const config = {
    headerText: "text-[#6B3FA0]", // White text for header
    textColor: "text-black", // Black text for body
    circleBg: "bg-[#8A4FF8]", // Lighter purple for circle accents
    dividerColor: "border-[#8A4FF8]", // Same purple for dividers
    background: "bg-white", // White background
  };

  return (
    <ElegantProfessionalContainer
      config={config}
      background={config.background}
    />
  );
};

export default ElegantPurple;
