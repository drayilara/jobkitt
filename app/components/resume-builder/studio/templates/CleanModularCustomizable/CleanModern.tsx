import CleanModularContainer from "./CleanModularContainer";

const CleanModern = () => {
  const modernConfig = {
    headerBg: "bg-[#F5F5F5]",
    textColor: "text-[#2C3E50]",
    circleBg: "bg-[#7D7D7D]",
    dividerColor: "border-[#E0E0E0]",
    border: "border-[#7D7D7D]",
    background: "bg-[#FFFFFF]",
  };
  return <CleanModularContainer config={modernConfig} />;
};

export default CleanModern;
