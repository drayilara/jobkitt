import ClassicContainer from "./ClassicContainer";

const ClassicVariantOne = () => {
  const config = {
    headlineText: "text-[#8A8A8A]",
    paragraphText: "text-jkitt-dark-200",
    border: "border-[#928e9e]",
    headlineBorderBottom: "border-jkitt-dark-500",
    wavy: false,
    squareBg: "bg-[#ebeef2]",
  };
  return <ClassicContainer config={config} />;
};

export default ClassicVariantOne;
