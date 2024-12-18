import React from "react";
import WhitePlusIcon from "@/app/components/icons/WhitePlusIcon";

const EmptyState = ({icon, headingText, subText, actionText=""}) => {
  return (
      <div className="flex flex-col items-center justify-center space-y-[32px]">
        {icon}

        <div>
            <h2 className="text-[16px] font-[600] text-jkitt-dark-200 text-center">
            {headingText}
            </h2>
            <p className="text-jkitt-dark-200 font-[500] text-[12px] text-center">{subText}</p>
        </div>

       {
        actionText && (
            <button 
            style={{
                    background: "linear-gradient(180deg, #6B41F6 0%, #8967F8 100%)",
                }}
            className="flex max-w-max justify-center items-center gap-[8px] rounded-[12px] px-[32px] py-[8px] text-[14px] font-[600] text-white shadow-sm ring-1 ring-inset ring-gray-300 sm:mt-0 sm:w-auto">
                <WhitePlusIcon />
                <span className="mr-2">{actionText}</span> 
            </button>
        )}
      </div>
  );
};

export default EmptyState;

