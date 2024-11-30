import React from 'react';

const TemplateCard = ({ template }) => {
  const { name, supported_formats, use_case, SvgComponent } = template;

  return (
    <div className="p-[12px] rounded-[12px] bg-jkitt-neutral-200 cursor-pointer">
      <div className="mb-[16px] flex justify-center">
        <SvgComponent className="w-full h-auto" />
      </div>
      <div className="flex items-center justify-between mb-[8px]">
        <h3 className="text-[18px] font-[600] text-jkitt-dark-500">{name}</h3>
        <div className="flex justify-center space-x-[4px]">
          {supported_formats.map((format) => (
            <button
              key={format}
              className="bg-jkitt-purple-50 text-jkitt-purple-400 text-[12px] font-[400] px-[4px] rounded-[4px]"
            >
              {format}
            </button>
          ))}
        </div>
      </div>

      <p className="text-jkitt-dark-400 font-[500] text-[14px]">{use_case}</p>
    </div>
  );
};

export default TemplateCard;
