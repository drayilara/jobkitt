import CompactCustomizableContainer from "./CompactCustomizableContainer";

const CompactBlue = () => {
  const config = {
    headlineText: "text-[#ffffff]",
    headerText: "text-[#1A73E8]",
    textColor: "text-[#444444]",
    boxBg: "bg-[#1A73E8]",
    dividerColor: "bg-[#1A73E8]",
    border: "border-[#444444]",
    background: "bg-[#F4F4F4]",
  };
  return (
    <CompactCustomizableContainer
      config={config}
      background={config.background}
    />
  );
};

export default CompactBlue;
