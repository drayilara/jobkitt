"use client";
import useIsMobile from "@/app/hooks/useIsMobile";
import VariantsSelector from "./preview-tools/VariantsSelector";
import LineHeightAdjuster from "./preview-tools/LineHeightAdjuster";
import FontPicker from "./preview-tools/FontPicker";
import FontSizeAdjuster from "./preview-tools/FontSizeAdjuster";
import useUser from "@/app/hooks/useUser";

const PreviewToolbar = ({ handleToggleTemplatePane, showTemplates }) => {
  const { user, error } = useUser();
  const userId = user?.uid
  const isMobile = useIsMobile();
  return (
<div
      className={`flex items-center fixed justify-center w-[736px]  z-50  max-sm:scale-[0.85] ${isMobile?'top-[80px] max-sm:top-[65px] ':''}`}
>
<div
      style={{ boxShadow: "0px 4px 14px 0px rgba(0, 0, 0, 0.10)" }}
      className="flex items-center justify-center bg-white border rounded-[12px] px-[16px] py-[8px] space-x-[24px] max-sm:space-x-[12px] max-xsm:space-x-[4.5px] text-[12px] font-[500] text-jkitt-dark-400 max-sm:scale-[0.85]"
    >
      {/* Font Selector */}
      <FontPicker userId={userId} />

      {/* Font Size Adjuster */}
      <FontSizeAdjuster userId={userId}/>

      {/* Line Height Adjuster */}
      <LineHeightAdjuster userId={userId}/>

      {/* Variants Selector */}
      <VariantsSelector userId={userId} />

      <span
        className={`${
          isMobile
            ? "hidden"
            : "cursor-pointer hover:bg-jkitt-neutral-300 px-[10px] py-[4px] rounded-[4px]"
        }`}
        onClick={handleToggleTemplatePane}
      >
        {showTemplates ? "Edit" : "Templates"}
      </span>
    </div>
</div>
  );
};

export default PreviewToolbar;

export const DownIcon = () => {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M4.66602 6.66666L7.99935 9.99999L11.3327 6.66666"
        stroke="#413A57"
        stroke-width="1.5"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  );
};
