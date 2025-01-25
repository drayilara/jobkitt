import CleanModularContainer from "./CleanModularContainer";

const CleanDustyRose = () => {
  const dustyBlueConfig = {
    headerBg: "bg-[#F4E9E9]",
    textColor: "text-[#4B2C2C]",
    circleBg: "bg-[#C68A8A]",
    dividerColor: "border-[#D9B8B8]",
    border: "border-[#C68A8A]",
    background: "bg-[#FFFFFF]",
  };

  return <CleanModularContainer config={dustyBlueConfig} />;
};

export default CleanDustyRose;
