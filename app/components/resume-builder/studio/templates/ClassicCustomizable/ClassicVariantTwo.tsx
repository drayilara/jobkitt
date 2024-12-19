import ClassicContainer from "./ClassicContainer";

const ClassicVariantTwo = () => {
  const config = {
    headlineText: "text-jkitt-dark-400",
    paragraphText: "text-jkitt-dark-300",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#9c80f9]",
    wavy: false,
    squareBg: "bg-jkitt-purple-100",
  };
  return <ClassicContainer background="bg-jkitt-purple-50" config={config} />;
};

export default ClassicVariantTwo;
