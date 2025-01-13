import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import { DownIcon } from "../PreviewToolbar";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { FaCheck } from "react-icons/fa6";
import { trackPreviewToolUse } from "@/app/lib/db";

const LineHeightAdjuster = ({userId}) => {
  const { toolbarProps, setToolbarProps } = useResumeBuilder();
      const handlePreviewTool = async () => {
        await trackPreviewToolUse(userId);
      };

  const optionsLineHeight = [
    {
      label: "1.4",
      icon: toolbarProps?.lineHeight === "1.4" ? FaCheck : "",
      onClick: () =>{
        handlePreviewTool()
        setToolbarProps((prev) => ({ ...prev, lineHeight: "1.4" }))},
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.lineHeight === "1.4"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "1.5",
      icon: toolbarProps?.lineHeight === "1.5" ? FaCheck : "",
      onClick: () =>{
        setToolbarProps((prev) => ({ ...prev, lineHeight: "1.5" }))
        handlePreviewTool()
      },
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.lineHeight === "1.5"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
    {
      label: "1.6",
      icon: toolbarProps?.lineHeight === "1.6" ? FaCheck : "",
      onClick: () =>
        {setToolbarProps((prev) => ({ ...prev, lineHeight: "1.6" }));  handlePreviewTool()},
      styles: `text-gray-600 hover:text-gray-800 ${
        toolbarProps?.lineHeight === "1.6"
          ? "flex-row-reverse gap-x-0 justify-between"
          : ""
      }`,
    },
  ];

  return (
    <div className="flex items-center space-x-[8px]">
      <button className="flex items-center justify-center">
        <LineHeight />
      </button>
      <span>{toolbarProps?.lineHeight || "1.4"}</span>
      <div className="mt-1">
        <OptionsDropdown
          trigger={<DownIcon />}
          options={optionsLineHeight}
          highlightTrigger={false}
          orientation="left"
          triggerHandler={() => console.log("Trigger clicked")}
        />
      </div>
    </div>
  );
};

export default LineHeightAdjuster;

const LineHeight = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M7.33268 2.66667H13.9993V4H7.33268V2.66667ZM3.99935 4.66667V7.33333H2.66602V4.66667H0.666016L3.33268 2L5.99935 4.66667H3.99935ZM3.99935 11.3333H5.99935L3.33268 14L0.666016 11.3333H2.66602V8.66667H3.99935V11.3333ZM7.33268 12H13.9993V13.3333H7.33268V12ZM5.99935 7.33333H13.9993V8.66667H5.99935V7.33333Z"
        fill="#413A57"
      />
    </svg>
  );
};
