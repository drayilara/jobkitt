import ClassicContainer from "./ClassicContainer";

const ClassicVariantThree = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-300",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-jkitt-dark-100",
    wavy: false,
    squareBg: "bg-jkitt-dark-100",
  };
  return <ClassicContainer background="bg-[#f6f8f9]" config={config} />;
};

export default ClassicVariantThree;
