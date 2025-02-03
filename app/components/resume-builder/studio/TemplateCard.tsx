import { useResumeBuilder } from "@/app/context/ResumeBuilderContext";
import useIsMobile from "@/app/hooks/useIsMobile";
import React from "react";

const TemplateCard = ({
  template,
  setStudioDisplay = null,
  setShowPreview = null,
}) => {
  const { id, name, supported_formats, use_case, SvgComponent, variants } =
    template;
  const {
    setTemplate,
    setToolbarProps,
    template: templateId,
  } = useResumeBuilder();
  const isMobile = useIsMobile();

  const isActive = templateId === id;

  return (
    <div
      className={`p-[12px] rounded-[12px] transition-all duration-150 cursor-pointer 
        ${
          isActive
            ? " shadow-purple-md border border-jkitt-purple-500"
            : "bg-jkitt-neutral-200 hover:shadow-purple-md hover:border hover:border-jkitt-purple-500"
        } 
       text-jkitt-dark-500  `}
      onClick={() => {
        setTemplate(id);
        setToolbarProps((prev) => ({
          font: "Roboto",
          lineHeight: "1.5",
          fontSize: 14,
          variant: variants[0].name,
        }));

        if (isMobile) {
          setShowPreview(true);
          setStudioDisplay("formSection");
        }
      }}
    >
      <div className="mb-[16px] flex justify-center">
        <SvgComponent className="w-full h-auto" />
      </div>
      <div className="flex items-center justify-between mb-[8px]">
        <h3 className={`text-[18px] font-[600] text-jkitt-dark-500`}>{name}</h3>
        <div className="flex justify-center space-x-[4px]">
          {supported_formats.map((format) => (
            <button
              key={format}
              className={`text-[12px] font-[400] px-[4px] rounded-[4px] bg-jkitt-purple-50 text-jkitt-purple-400`}
            >
              {format}
            </button>
          ))}
        </div>
      </div>

      <p className={`text-[14px] font-[500] text-jkitt-dark-400`}>{use_case}</p>
    </div>
  );
};

export default TemplateCard;
