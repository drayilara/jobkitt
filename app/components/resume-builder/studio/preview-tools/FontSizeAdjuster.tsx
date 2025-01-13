import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { trackPreviewToolUse } from "@/app/lib/db";

const FontSizeAdjuster = ({userId}) => {
  const { toolbarProps, setToolbarProps } = useResumeBuilder();
  const fontSizes = [12, 13, 14, 15, 16, 17, 18];
  const currentFontSize = toolbarProps?.fontSize || 14;

    const handlePreviewTool = async () => {
      await trackPreviewToolUse(userId);
    };
  const increaseFontSize = () => {
    if (currentFontSize < Math.max(...fontSizes)) {
      setToolbarProps((prev) => ({ ...prev, fontSize: currentFontSize + 1 }));
    }
   handlePreviewTool()
  };

  const decreaseFontSize = () => {
    if (currentFontSize > Math.min(...fontSizes)) {
      setToolbarProps((prev) => ({ ...prev, fontSize: currentFontSize - 1 }));
    }
    handlePreviewTool()
  };

  return (
    <div className="flex items-center space-x-[8px]">
      <button
        onClick={decreaseFontSize}
        className={`flex items-center justify-center ${
          currentFontSize === Math.min(...fontSizes)
            ? "opacity-50 cursor-not-allowed"
            : ""
        }`}
        disabled={currentFontSize === Math.min(...fontSizes)}
      >
        <MinusIcon />
      </button>
      <span className="font-semibold">{currentFontSize}</span>
      <button
        onClick={increaseFontSize}
        className={`flex items-center justify-center ${
          currentFontSize === Math.max(...fontSizes)
            ? "opacity-50 cursor-not-allowed"
            : ""
        }`}
        disabled={currentFontSize === Math.max(...fontSizes)}
      >
        <PlusIcon />
      </button>
    </div>
  );
};

export default FontSizeAdjuster;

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
