import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import { calculateFontSize } from "../ModularFunc";
import { RxDragHandleDots2 } from "react-icons/rx";
const SectionHeader = ({ title, config, draggable = true }) => {
  const { toolbarProps } = useResumeBuilder();
  return (
    <div
      className={`w-full  mb-3 ${config.headerText} flex items-center gap-5`}
    >
      {draggable && (
        <span className="hidden draggable-icon absolute left-[-24px] top-[10px] transform -translate-y-1/2 text-gray-500 cursor-grab ">
          <RxDragHandleDots2 size={20} />
        </span>
      )}
      <h2
        className={`uppercase tracking-widest font-bold `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
          whiteSpace: "nowrap",
        }}
      >
        {title}
      </h2>
      <div className={`w-full h-[2px] ${config.dividerColor}`}></div>
    </div>
  );
};

export default SectionHeader;
