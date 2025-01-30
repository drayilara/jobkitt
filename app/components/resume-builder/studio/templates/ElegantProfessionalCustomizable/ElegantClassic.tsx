import ElegantProfessionalContainer from "./ElegantProfessionalContainer";

const ElegantClassic = () => {
  const config = {
    headerBg: "bg-[#E5EEF4]",
    headerText: "text-[#003366]",
    textColor: "text-[#1E1E1E]",
    circleBg: "bg-[#003366]",
    dividerColor: "border-[#003366]",
    border: "border-[#003366]",
    background: "bg-[#ffffff]",
  };
  return <ElegantProfessionalContainer config={config} />;
};

export default ElegantClassic;
