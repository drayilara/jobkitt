import ClassicContainer from "./ClassicContainer";

const ClassicVariantOne = () => {
  const config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-[#928e9e]",
    textHex: "#928e9e",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-[#11092d]",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
    background: "bg-[#ffffff]",
  };
  return <ClassicContainer config={config} />;
};

export default ClassicVariantOne;
