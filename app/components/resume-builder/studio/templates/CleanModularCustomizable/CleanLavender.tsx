import CleanModularContainer from "./CleanModularContainer";

const CleanLavender = () => {
  const lavenderConfig = {
    headerBg: "bg-[#E8E5F4]",
    textColor: "text-[#392B5C]",
    circleBg: "bg-[#392B5C]",
    dividerColor: "border-[#B5A5D4]",
    border: "border-[#392B5C]",
    background: "bg-[#ffffff]",
  };
  return <CleanModularContainer config={lavenderConfig} />;
};

export default CleanLavender;
