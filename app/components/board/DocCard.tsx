import React from "react";
import SingleEllipseWhite from "../icons/SingleEllipseWhite";
import OptionsDropdown from "../shared/OptionsDropdown";
import Pencil from "../icons/Pencil"
import DeleteBasket from "../icons/DeleteBasket"

const DocumentCard = () => {

    const options = [
      {
        label: "Edit",
        icon: Pencil,
        styles: "text-jkitt-dark-200",
        onClick: () => {},
      },
      {
        label: "Delete doc",
        icon: DeleteBasket,
        styles: "text-jkitt-flame-100",
        onClick: () => {},
      },
    ];
  
  return (
    <div className="bg-red-400 rounded-[11.07px] p-[11.71px] text-white min-w-[186px]">
      <div className="flex items-center justify-between">
            <p className="bg-jkitt-tomato-400 text-jkitt-neutral-50 text-[9.756px] font-[600] px-[3.9px] text-center">
                TRANSCRIPT
            </p>

          <div>
            <OptionsDropdown
                  options={options}
                  trigger={<SingleEllipseWhite />}
                  higlightTrigger={false}
                  orientation="right"
              />
            </div>
      </div>

      <div className="flex justify-center items-center w-full py-[40px]">
            <span className="text-[31-2px] font-[500]">PDF</span>
      </div>

      <div className="flex flex-col items-center gap-[2px] justify-center h-full">
        <span className="text-sm mt-2">CV.pdf</span>
        <span className="text-xs mt-1">1d ago</span>
      </div>
      
    </div>
  );
};

export default DocumentCard;
