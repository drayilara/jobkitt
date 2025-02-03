import ClassicContainer from "./ClassicContainer";

const ClassicVariantTwo = () => {
  const config = {
    headlineText: "text-[#413a57]",
    paragraphText: "text-[#605a72]",
    textHex: "#605a72",
    border: "border-[#605a72]",
    headlineBorderBottom: "border-[#9c80f9]",
    wavy: false,
    squareBg: "bg-[#d1c4fc]",
    background: "bg-[#f0ecfe]",
  };
  return <ClassicContainer background="bg-[#f0ecfe]" config={config} />;
};

export default ClassicVariantTwo;
