import { RxDragHandleDots2 } from "react-icons/rx";
import { calculateFontSize } from "../ModularFunc";
import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";

const SectionHeader = ({ title, config, draggable = true }) => {
  const { toolbarProps } = useResumeBuilder();
  return (
    <div className={` p-2 mb-3`}>
      {draggable && (
        <span
          className={`hidden draggable-icon absolute left-[-24px] top-[20px] transform -translate-y-1/2 ${config.heading} cursor-grab `}
        >
          <RxDragHandleDots2 size={20} />
        </span>
      )}
      <h2
        className={` font-bold  ${config.heading} mb-2 tracking-wider  `}
        style={{
          fontSize: calculateFontSize(toolbarProps.fontSize, "sectionTitle"),
        }}
      >
        {title}
      </h2>
    </div>
  );
};

export default SectionHeader;
