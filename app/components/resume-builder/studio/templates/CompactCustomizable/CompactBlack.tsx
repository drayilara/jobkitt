import CompactCustomizableContainer from "./CompactCustomizableContainer";

const CompactBlack = () => {
  const config = {
    headlineText: "text-[#FFFFFF]",
    headerText: "text-[#1E1E1E]",
    textColor: "text-[#1E1E1E]",
    boxBg: "bg-[#1E1E1E]",
    dividerColor: "bg-[#1E1E1E]",
    border: "border-[#1E1E1E]",
    background: "bg-[#ffffff]",
  };
  return (
    <CompactCustomizableContainer
      config={config}
      background={config.background}
    />
  );
};

export default CompactBlack;
