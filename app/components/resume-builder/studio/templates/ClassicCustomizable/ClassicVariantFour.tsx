import ClassicContainer from "./ClassicContainer";

const ClassicVariantFour = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-400",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#DFDF82]",
    wavy: false,
    squareBg: "bg-[#DFDF82]",
  };
  return <ClassicContainer background="bg-[#feffef]" config={config} />;
};

export default ClassicVariantFour;
