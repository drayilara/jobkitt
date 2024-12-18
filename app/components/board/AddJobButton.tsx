import React from "react";
import PlusIcon from "@/app/components/icons/PlusIcon";



const AddJobButton = ({onClick}) => {
  return (
    <button onClick={onClick} className="w-full px-[6px] py-[8px] rounded-[6px] shadow-sm flex items-center justify-center hover:shadow-md bg-jkitt-neutral-50 transition-shadow duration-300">
      <PlusIcon />
    </button>
  );
};

export default AddJobButton;
