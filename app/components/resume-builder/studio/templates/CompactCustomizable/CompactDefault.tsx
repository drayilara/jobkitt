import CompactCustomizableContainer from "./CompactCustomizableContainer";

const CompactDefault = () => {
  const config = {
    headlineText: "text-[#ffffff]",
    headerText: "text-[#99184D]",
    textColor: "text-[#000000]",
    boxBg: "bg-[#99184D]",
    dividerColor: "bg-[#99184D]",
    border: "border-[#000000]",
    background: "bg-[#ffffff]",
  };
  return <CompactCustomizableContainer config={config} />;
};

export default CompactDefault;
