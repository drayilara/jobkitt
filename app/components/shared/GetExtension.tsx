"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

const GetExtension = () => {
  return (
    <div className="get-extension-container w-full p-[16px] rounded-[8px] bg-jkitt-purple-500">
      <div className="logo-area flex gap-[6px] justify-start items-start pb-[24px]">
        <Image src="/assets/icons/jobkitt_icon.svg" width={15} height={12} alt="Logo" className="logo" />
        <Image src="/assets/icons/jobkitt.svg" width={36} height={12} alt="Logo" className="logo" />
      </div>
      <div className="text-area font-white gap-[8px]">
        <h1 className="bold-text font-[700] text-[16px] leading-[22.4px] text-white">Job tracking made easy and convenient</h1>
        <p className="light-text text-[#D1C4FC] text-[12px] font-[500] leading-[16.8px]">
          Download our chrome extension today to supercharge your job tracking
          process.
        </p>
        <Link href={"#"} className="cta-button text-[16px] font-[700] text-white leading-[16.8px]">
          Let's go
        </Link>
      </div>
    </div>
  );
};

export default GetExtension;
