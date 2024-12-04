"use client";
import OptionsDropdown from "@/app/components/shared/OptionsDropdown";
import useIsMobile from "@/app/hooks/useIsMobile";

const optionsFont = [
  {
    label: "Roboto",
    icon: "",
    onClick: () => alert("smaple clicked"),
    styles: "text-gray-600 hover:text-gray-800",
  },
  {
    label: "Montserrat",
    icon: "",
    onClick: () => alert("smaple clicked"),
    styles: "text-gray-600 hover:text-gray-800",
  },
];

const PreviewToolbar = ({ handleToggleTemplatePane }) => {
  const isMobile = useIsMobile();
  return (
    <div
      style={{ boxShadow: "0px 4px 14px 0px rgba(0, 0, 0, 0.10)" }}
      className="flex items-center fixed center bg-white border rounded-[12px] px-[16px] py-[8px] space-x-[24px] max-sm:space-x-[12px] max-xsm:space-x-[4.5px] text-[12px] font-[500] text-jkitt-dark-400"
    >
      {/* Font Selector */}
      <div className="flex items-center justify-center space-x-[4px]">
        <p>Inter</p>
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

      {/* Font Size Adjuster */}
      <div className="flex items-center space-x-[8px]">
        <button className="flex items-center justify-center">
          <PlusIcon />
        </button>
        <span>12</span>
        <button className="flex items-center justify-center">
          <MinusIcon />
        </button>
      </div>

      {/* Line Height Adjuster */}
      <div className="flex items-center space-x-[8px]">
        <button className="flex items-center justify-center">
          <LineHeight />
        </button>
        <span>1.5</span>
        <div className="mt-1">
          <OptionsDropdown
            trigger={<DownIcon />}
            options={optionsFont}
            highlightTrigger={false}
            orientation="left"
            triggerHandler={() => console.log("Trigger clicked")}
          />
        </div>
      </div>

      {/* Variants Selector */}
      <div className="flex items-center space-x-[4px]">
        <span>Variants</span>
        <div className="mt-1">
          <OptionsDropdown
            trigger={<DownIcon />}
            options={optionsFont}
            highlightTrigger={false}
            orientation="left"
            triggerHandler={() => console.log("Trigger clicked")}
          />
        </div>
      </div>

      <span
        className={`${
          isMobile
            ? "hidden"
            : "cursor-pointer hover:bg-jkitt-neutral-300 px-[10px] py-[4px] rounded-[4px]"
        }`}
        onClick={handleToggleTemplatePane}
      >
        Templates
      </span>
    </div>
  );
};

export default PreviewToolbar;

const DownIcon = () => {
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

const PlusIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M12.6673 8.66533H8.66732V12.6653H7.33398V8.66533H3.33398V7.332H7.33398V3.332H8.66732V7.332H12.6673V8.66533Z"
        fill="#413A57"
      />
    </svg>
  );
};

const MinusIcon = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <path
        d="M12.6673 8.66533H3.33398V7.332H12.6673V8.66533Z"
        fill="#413A57"
      />
    </svg>
  );
};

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
