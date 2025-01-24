import ElegantProfessionalContainer from "./ElegantProfessionalContainer";

const ElegantModern = () => {
  const config = {
    headerBg: "bg-[#F7F9FB]", // Light modern background for the header
    headerText: "text-[#2D3748]", // Dark slate gray for the header text
    textColor: "text-[#4A5568]", // Medium slate gray for general text
    circleBg: "bg-[#3182CE]", // Blue for decorative elements like circles
    dividerColor: "border-[#3182CE]", // Matching blue for dividers
    border: "border-[#CBD5E0]", // Light gray for borders
    background: "bg-[#F3F4F6]", // Light grayish-blue for the background
  };
  return (
    <ElegantProfessionalContainer
      config={config}
      background={config.background}
    />
  );
};

export default ElegantModern;
