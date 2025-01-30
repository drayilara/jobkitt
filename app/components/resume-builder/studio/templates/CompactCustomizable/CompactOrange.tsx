import CompactCustomizableContainer from "./CompactCustomizableContainer";

const CompactOrange = () => {
  const config = {
    headlineText: "text-[#ffffff]",
    headerText: "text-[#FF5722]",
    textColor: "text-[#222222]",
    boxBg: "bg-[#FF5722]",
    dividerColor: "bg-[#FF5722]",
    border: "border-[#222222]",
    background: "bg-[#EAEAEA]",
  };
  return (
    <CompactCustomizableContainer
      config={config}
      background={config.background}
    />
  );
};

export default CompactOrange;
