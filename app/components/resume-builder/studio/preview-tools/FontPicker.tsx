import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import { FaCheck } from "react-icons/fa6";
import { DownIcon } from "../PreviewToolbar";

const FontPicker = () => {
  const { toolbarProps, setToolbarProps } = useResumeBuilder();
  const isMobile = useIsMobile();
  const optionsFont = [
    {
      label: "Roboto",
      icon: toolbarProps?.font === "Roboto" ? FaCheck : "",
      onClick: () => setToolbarProps((prev) => ({ ...prev, font: "Roboto" })),
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.font === "Roboto"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "Montserrat",
      icon: toolbarProps?.font === "Montserrat" ? FaCheck : "",
      onClick: () =>
        setToolbarProps((prev) => ({ ...prev, font: "Montserrat" })),
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.font === "Montserrat"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "Playfair",
      icon: toolbarProps?.font === "Playfair" ? FaCheck : "",
      onClick: () => setToolbarProps((prev) => ({ ...prev, font: "Playfair" })),
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.font === "Playfair"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "Lora",
      icon: toolbarProps?.font === "Lora" ? FaCheck : "",
      onClick: () => setToolbarProps((prev) => ({ ...prev, font: "Lora" })),
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.font === "Lora"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "Parisienne",
      icon: toolbarProps?.font === "Parisienne" ? FaCheck : "",
      onClick: () =>
        setToolbarProps((prev) => ({ ...prev, font: "Parisienne" })),
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.font === "Parisienne"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
  ];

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
