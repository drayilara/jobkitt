import ClassicContainer from "./ClassicContainer";

const ClassicVariantFour = () => {
  const config = {
    headlineText: "text-[#413a57]",
    paragraphText: "text-[#413a57]",
    textHex: "#605a72",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#DFDF82]",
    wavy: false,
    squareBg: "bg-[#DFDF82]",
    background: "bg-[#feffef]",
  };
  return <ClassicContainer background="bg-[#feffef]" config={config} />;
};

export default ClassicVariantFour;
