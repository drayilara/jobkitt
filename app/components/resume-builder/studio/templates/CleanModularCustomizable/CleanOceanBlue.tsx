import CleanModularContainer from "./CleanModularContainer";

const CleanOceanBlue = () => {
  const oceanBlueConfig = {
    headerBg: "bg-[#E5EEF4]",
    textColor: "text-[#2B4B5C]",
    circleBg: "bg-[#2B4B5C]",
    dividerColor: "border-[#A5C3D4]",
    border: "border-[#2B4B5C]",
    background: "bg-[#ffffff]",
  };
  return <CleanModularContainer config={oceanBlueConfig} />;
};

export default CleanOceanBlue;
