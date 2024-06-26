import React from "react";
import Link from "next/link";

const Breadcrumb = () => {
  return (
    <nav className="flex items-center text-jkitt-dark-200 space-x-[8px] font-[500] text-[14px] leading-[21px] min-w-max">
      <Link href="#">All boards</Link>
      <span>/</span>
      <Link href="#">Current board</Link>
      <span>/</span>
      <span className="text-jkitt-purple-500 font-[600] text-[14px]">Board</span>
    </nav>
  );
};

export default Breadcrumb;
