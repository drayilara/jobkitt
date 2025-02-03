import ClassicContainer from "./ClassicContainer";

const ClassicVariantThree = () => {
  const config = {
    headlineText: "text-[#413a57]",
    paragraphText: "text-[#605a72]",
    textHex: "#605a72",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#b5b3be]",
    wavy: false,
    squareBg: "bg-[#b5b3be]",
    background: "bg-[#f6f8f9]",
  };
  return <ClassicContainer background="bg-[#f6f8f9]" config={config} />;
};

export default ClassicVariantThree;
