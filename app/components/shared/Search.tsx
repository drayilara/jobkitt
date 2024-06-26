import React from "react";
import Image from "next/image";

const SearchInput = () => {
  return (
    <div className="flex items-center gap-[8px] bg-jkitt-neutral-200 p-[8px] rounded-[12px] min-w-max">
      <Image
        src="/assets/icons/search.svg"
        alt="Search Icon"
        width={18}
        height={18}
      />
      <input
        type="text"
        placeholder="Search"
        className="bg-jkitt-neutral-200 m-0 p-0 border-none focus:outline-none focus:ring-0 placeholder-jkitt-dark-200"
      />
    </div>
  );
};

export default SearchInput;
