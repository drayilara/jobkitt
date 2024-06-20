import React from "react";
import Image from "next/image";

const Filter = () => {
  return (
    <div className="flex items-center gap-[8px] bg-jkitt-neutral-200 p-[8px] rounded-[12px] cursor-pointer">
      <Image
        src="/assets/icons/filter.svg"
        alt="Filter Icon"
        width={18}
        height={18}
      />
      <span className="text-jkitt-dark-200 text-[14px] font-[500]">Filter</span>
    </div>
  );
};

export default Filter;
