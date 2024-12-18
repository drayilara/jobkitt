import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const ClassicContainer = ({ children, background = "bg-jkitt-neutral-50" }) => {
  const { toolbarProps } = useResumeBuilder();
  const fontClass =
    {
      Roboto: "font-Roboto",
      Montserrat: "font-Montserrat",
      Playfair: "font-Playfair",
      Lora: "font-Lora",
      Parisienne: "font-Parisienne",
    }[toolbarProps.font] || "font-Roboto";
  const lineHeightClass =
    {
      "1.4": "leading-[1.4]",
      "1.5": "leading-[1.5]",
      "1.6": "leading-[1.6]",
    }[toolbarProps.lineHeight] || "leading-[1.5]";

  return (
    <div
      className={`gap-y-[24px] flex flex-col w-[736px] min-h-screen p-12 ${background}  rounded-[6px] mt-[50px] overlow-scroll ${fontClass} ${lineHeightClass}`}
    >
      {children}
    </div>
  );
};

export default ClassicContainer;
