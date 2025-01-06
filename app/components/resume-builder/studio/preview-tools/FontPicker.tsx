import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import { FaCheck } from "react-icons/fa6";
import { DownIcon } from "../PreviewToolbar";

const FontPicker = () => {
  const { toolbarProps, setToolbarProps } = useResumeBuilder();
  const isMobile = useIsMobile();
  const fonts = [
    "Roboto",
    "Montserrat",
    "Playfair",
    "Lora",
    "Merriweather",
    "Open Sans",
    "Pacifico",
    "Allura",
    "Lato",
    "Quicksand",
    "Raleway",
  ];
  
  const optionsFont = fonts.map((font) => ({
    label: font,
    icon: (toolbarProps?.font || "Roboto") === font ? FaCheck : "",
    onClick: () =>
      setToolbarProps((prev) => ({ ...prev, font: font || "Roboto" })),
    styles: `text-gray-600 hover:text-gray-800 ${
      (toolbarProps?.font || "Roboto") === font
        ? "flex-row-reverse gap-x-0 justify-between"
        : ""
    }`,
  }));
  

  

  return (
    <div className="flex items-center justify-center space-x-[4px]">
      <p>{toolbarProps?.font}</p>
      <div className="mt-1">
        <OptionsDropdown
          trigger={<DownIcon />}
          options={optionsFont}
          highlightTrigger={false}
          orientation={isMobile ? "right" : "left"}
          triggerHandler={() => console.log("Trigger clicked")}
        />
      </div>
    </div>
  );
};

export default FontPicker;
