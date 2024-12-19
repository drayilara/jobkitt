import ClassicContainer from "./ClassicContainer";

const ClassicVariantFive = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-400",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#DFDF82]",
    wavy: true,
    squareBg: "bg-[#DFDF82]",
  };
  return <ClassicContainer background="bg-[#feffef]" config={config} />;
};

export default ClassicVariantFive;
