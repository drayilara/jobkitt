import React from "react";
import Link from "next/link";
import _ from "lodash"

const Breadcrumb = ({currentBoard, currentTab}) => {
  return (
    <nav className="flex items-center text-jkitt-dark-200 space-x-[8px] font-[500] text-[14px] leading-[21px] min-w-max">
      <Link href="/all-boards">All boards</Link>
      <span>/</span>
      <span>{_.capitalize(currentBoard)}</span>
      <span>/</span>
      <span className="text-jkitt-purple-500 font-[600] text-[14px]">{currentTab}</span>
    </nav>
  );
};

export default Breadcrumb;
