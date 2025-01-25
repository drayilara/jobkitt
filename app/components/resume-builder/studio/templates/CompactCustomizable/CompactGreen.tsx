import CompactCustomizableContainer from "./CompactCustomizableContainer";

const CompactGreen = () => {
  const config = {
    headlineText: "text-[#FFFFFF]",
    headerText: "text-[#4CAF50]",
    textColor: "text-[#1e1e1e]",
    boxBg: "bg-[#4CAF50]",
    dividerColor: "bg-[#4CAF50]",
    border: "border-[#1e1e1e]",
    background: "bg-[#ffffff]",
  };
  return (
    <CompactCustomizableContainer
      config={config}
      background={config.background}
    />
  );
};

export default CompactGreen;
