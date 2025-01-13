import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import React from "react";
import { DownIcon } from "../PreviewToolbar";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { FaCheck } from "react-icons/fa6";
import { templates } from "@/app/lib/templates";
import { trackPreviewToolUse } from "@/app/lib/db";

const VariantsSelector = ({userId}) => {
  const { toolbarProps, setToolbarProps, template } = useResumeBuilder();
  const selectedTemplate = templates.find((t) => t.id === template);
    const handlePreviewTool = async () => {
      await trackPreviewToolUse(userId);
    };
  const optionsVariant =
    selectedTemplate?.variants.map((variant) => ({
      label: variant.name,
      icon: toolbarProps?.variant === variant.name ? FaCheck : "",
      onClick: () =>{
        setToolbarProps((prev) => ({
          ...prev,
          variant: variant.name,
        }))
        handlePreviewTool()
      },
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.variant === variant.name
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    })) || [];

    console.log("options variants: ", optionsVariant);

  return (
    <div className="flex items-center space-x-[4px]">
      <span>Variants</span>
      <div className="mt-1">
        <OptionsDropdown
          trigger={<DownIcon />}
          options={optionsVariant}
          highlightTrigger={false}
          orientation="left"
          triggerHandler={() => console.log("Trigger clicked")}
        />
      </div>
    </div>
  );
};

export default VariantsSelector;
