import CleanModularContainer from "./CleanModularContainer";

const CleanWarmSage = () => {
  const WarmSageConfig = {
    headerBg: "bg-[#EAF0F4]",
    textColor: "text-[#2C3A4B]",
    circleBg: "bg-[#4B88A2]",
    dividerColor: "border-[#A9C6D9]",
    border: "border-[#4B88A2]",
    background: "bg-[#FFFFFF]",
  };
  return <CleanModularContainer config={WarmSageConfig} />;
};

export default CleanWarmSage;
